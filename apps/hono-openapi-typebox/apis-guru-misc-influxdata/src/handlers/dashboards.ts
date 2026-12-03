import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AddResourceMemberRequestBodySchema,
  CellSchema,
  CellUpdateSchema,
  CellWithViewPropertiesSchema,
  CellsSchema,
  CreateCellSchema,
  CreateDashboardRequestSchema,
  DashboardSchema,
  DashboardWithViewPropertiesSchema,
  DashboardsSchema,
  ErrorSchema,
  LabelMappingSchema,
  LabelResponseSchema,
  LabelsResponseSchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  ViewSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const dashboardsHandler = new Hono()
  .get(
    '/dashboards',
    describeRoute({
      operationId: 'GetDashboards',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DashboardsSchema)) },
          },
          description: 'All dashboards',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all dashboards',
      tags: ['Dashboards'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          descending: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          owner: Type.Optional(Type.String()),
          sortBy: Type.Optional(
            Type.Union([Type.Literal('ID'), Type.Literal('CreatedAt'), Type.Literal('UpdatedAt')]),
          ),
          id: Type.Optional(Type.Array(Type.String())),
          orgID: Type.Optional(Type.String()),
          org: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dashboards',
    describeRoute({
      operationId: 'PostDashboards',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([DashboardSchema, DashboardWithViewPropertiesSchema]),
                ),
              ),
            },
          },
          description: 'Added dashboard',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Create a dashboard',
      tags: ['Dashboards'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(CreateDashboardRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboards/:dashboardID',
    describeRoute({
      operationId: 'GetDashboardsID',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([DashboardSchema, DashboardWithViewPropertiesSchema]),
                ),
              ),
            },
          },
          description: 'Retrieve a single dashboard',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Dashboard not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve a Dashboard',
      tags: ['Dashboards'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dashboardID: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include: Type.Optional(Type.Literal('properties')) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dashboards/:dashboardID',
    describeRoute({
      operationId: 'DeleteDashboardsID',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Dashboard not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a dashboard',
      tags: ['Dashboards'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dashboardID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dashboards/:dashboardID',
    describeRoute({
      operationId: 'PatchDashboardsID',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DashboardSchema)) },
          },
          description: 'Updated dashboard',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Dashboard not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Update a dashboard',
      tags: ['Dashboards'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dashboardID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          cells: Type.Optional(CellWithViewPropertiesSchema),
          description: Type.Optional(
            Type.String({ description: 'optional, when provided will replace the description' }),
          ),
          name: Type.Optional(
            Type.String({ description: 'optional, when provided will replace the name' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dashboards/:dashboardID/cells',
    describeRoute({
      description:
        'Replaces all cells in a dashboard. This is used primarily to update the positional information of all cells.',
      operationId: 'PutDashboardsIDCells',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DashboardSchema)) },
          },
          description: 'Replaced dashboard cells',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Dashboard not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Replace cells in a dashboard',
      tags: ['Cells', 'Dashboards'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dashboardID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(CellsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dashboards/:dashboardID/cells',
    describeRoute({
      operationId: 'PostDashboardsIDCells',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CellSchema)) } },
          description: 'Cell successfully added',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Dashboard not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Create a dashboard cell',
      tags: ['Cells', 'Dashboards'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dashboardID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(CreateCellSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dashboards/:dashboardID/cells/:cellID',
    describeRoute({
      operationId: 'DeleteDashboardsIDCellsID',
      responses: {
        '204': { description: 'Cell successfully deleted' },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Cell or dashboard not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a dashboard cell',
      tags: ['Cells', 'Dashboards'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ dashboardID: Type.String(), cellID: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dashboards/:dashboardID/cells/:cellID',
    describeRoute({
      description:
        "Updates the non positional information related to a cell. Updates to a single cell's positional data could cause grid conflicts.",
      operationId: 'PatchDashboardsIDCellsID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CellSchema)) } },
          description: 'Updated dashboard cell',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Cell or dashboard not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Update the non-positional information related to a cell',
      tags: ['Cells', 'Dashboards'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ dashboardID: Type.String(), cellID: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(CellUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboards/:dashboardID/cells/:cellID/view',
    describeRoute({
      operationId: 'GetDashboardsIDCellsIDView',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ViewSchema)) } },
          description: 'A dashboard cells view',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Cell or dashboard not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve the view for a cell',
      tags: ['Cells', 'Dashboards', 'Views'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ dashboardID: Type.String(), cellID: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dashboards/:dashboardID/cells/:cellID/view',
    describeRoute({
      operationId: 'PatchDashboardsIDCellsIDView',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ViewSchema)) } },
          description: 'Updated cell view',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Cell or dashboard not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Update the view for a cell',
      tags: ['Cells', 'Dashboards', 'Views'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ dashboardID: Type.String(), cellID: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(ViewSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboards/:dashboardID/labels',
    describeRoute({
      operationId: 'GetDashboardsIDLabels',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LabelsResponseSchema)) },
          },
          description: 'A list of all labels for a dashboard',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all labels for a dashboard',
      tags: ['Dashboards'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dashboardID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dashboards/:dashboardID/labels',
    describeRoute({
      operationId: 'PostDashboardsIDLabels',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LabelResponseSchema)) },
          },
          description: 'The label added to the dashboard',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add a label to a dashboard',
      tags: ['Dashboards'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dashboardID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(LabelMappingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dashboards/:dashboardID/labels/:labelID',
    describeRoute({
      operationId: 'DeleteDashboardsIDLabelsID',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Dashboard not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a label from a dashboard',
      tags: ['Dashboards'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ dashboardID: Type.String(), labelID: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboards/:dashboardID/members',
    describeRoute({
      operationId: 'GetDashboardsIDMembers',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResourceMembersSchema)) },
          },
          description: 'A list of users who have member privileges for a dashboard',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all dashboard members',
      tags: ['Dashboards'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dashboardID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dashboards/:dashboardID/members',
    describeRoute({
      operationId: 'PostDashboardsIDMembers',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResourceMemberSchema)) },
          },
          description: 'Added to dashboard members',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add a member to a dashboard',
      tags: ['Dashboards'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dashboardID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(AddResourceMemberRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dashboards/:dashboardID/members/:userID',
    describeRoute({
      operationId: 'DeleteDashboardsIDMembersID',
      responses: {
        '204': { description: 'Member removed' },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Remove a member from a dashboard',
      tags: ['Dashboards'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userID: Type.String(), dashboardID: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboards/:dashboardID/owners',
    describeRoute({
      operationId: 'GetDashboardsIDOwners',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResourceOwnersSchema)) },
          },
          description: 'A list of users who have owner privileges for a dashboard',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all dashboard owners',
      tags: ['Dashboards'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dashboardID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dashboards/:dashboardID/owners',
    describeRoute({
      operationId: 'PostDashboardsIDOwners',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResourceOwnerSchema)) },
          },
          description: 'Added to dashboard owners',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add an owner to a dashboard',
      tags: ['Dashboards'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dashboardID: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(AddResourceMemberRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dashboards/:dashboardID/owners/:userID',
    describeRoute({
      operationId: 'DeleteDashboardsIDOwnersID',
      responses: {
        '204': { description: 'Owner removed' },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Remove an owner from a dashboard',
      tags: ['Dashboards'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userID: Type.String(), dashboardID: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
