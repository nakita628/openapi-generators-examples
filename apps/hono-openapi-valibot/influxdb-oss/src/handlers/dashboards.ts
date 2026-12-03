import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  ErrorSchema,
  ViewSchema,
  CellUpdateSchema,
  CreateCellSchema,
  CellWithViewPropertiesSchema,
  CellSchema,
  CellsSchema,
  CreateDashboardRequestSchema,
  DashboardWithViewPropertiesSchema,
  DashboardSchema,
  DashboardsSchema,
  AddResourceMemberRequestBodySchema,
  LabelMappingSchema,
  LabelsResponseSchema,
  LabelResponseSchema,
} from '../components'

export const dashboardsHandler = new Hono()
  .get(
    '/dashboards/:dashboardID',
    describeRoute({
      operationId: 'GetDashboardsID',
      tags: ['Dashboards'],
      summary: 'Retrieve a dashboard',
      responses: {
        '200': {
          description: 'Retrieve a single dashboard',
          content: {
            'application/json': {
              schema: resolver(v.union([DashboardSchema, DashboardWithViewPropertiesSchema])),
            },
          },
        },
        '404': {
          description: 'Dashboard not found',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ dashboardID: v.string() })),
    validator('query', v.partial(v.object({ include: v.literal('properties') }))),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dashboards/:dashboardID',
    describeRoute({
      operationId: 'DeleteDashboardsID',
      tags: ['Dashboards'],
      summary: 'Delete a dashboard',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          description: 'Dashboard not found',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ dashboardID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dashboards/:dashboardID',
    describeRoute({
      operationId: 'PatchDashboardsID',
      tags: ['Dashboards'],
      summary: 'Update a dashboard',
      responses: {
        '200': {
          description: 'Updated dashboard',
          content: { 'application/json': { schema: resolver(DashboardSchema) } },
        },
        '404': {
          description: 'Dashboard not found',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ dashboardID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('optional, when provided will replace the name')),
          description: v.pipe(
            v.string(),
            v.description('optional, when provided will replace the description'),
          ),
          cells: v.pipe(
            CellWithViewPropertiesSchema,
            v.description(
              'optional, when provided will replace all existing cells with the cells provided',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dashboards/:dashboardID/cells',
    describeRoute({
      operationId: 'PutDashboardsIDCells',
      tags: ['Cells', 'Dashboards'],
      summary: 'Replace cells in a dashboard',
      description:
        'Replaces all cells in a dashboard. This is used primarily to update the positional information of all cells.',
      responses: {
        '201': {
          description: 'Replaced dashboard cells',
          content: { 'application/json': { schema: resolver(DashboardSchema) } },
        },
        '404': {
          description: 'Dashboard not found',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ dashboardID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', CellsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dashboards/:dashboardID/cells',
    describeRoute({
      operationId: 'PostDashboardsIDCells',
      tags: ['Cells', 'Dashboards'],
      summary: 'Create a dashboard cell',
      responses: {
        '201': {
          description: 'Cell successfully added',
          content: { 'application/json': { schema: resolver(CellSchema) } },
        },
        '404': {
          description: 'Dashboard not found',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ dashboardID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', CreateCellSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dashboards/:dashboardID/cells/:cellID',
    describeRoute({
      operationId: 'DeleteDashboardsIDCellsID',
      tags: ['Cells', 'Dashboards'],
      summary: 'Delete a dashboard cell',
      responses: {
        '204': { description: 'Cell successfully deleted' },
        '404': {
          description: 'Cell or dashboard not found',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ dashboardID: v.string(), cellID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dashboards/:dashboardID/cells/:cellID',
    describeRoute({
      operationId: 'PatchDashboardsIDCellsID',
      tags: ['Cells', 'Dashboards'],
      summary: 'Update the non-positional information related to a cell',
      description:
        "Updates the non positional information related to a cell. Updates to a single cell's positional data could cause grid conflicts.",
      responses: {
        '200': {
          description: 'Updated dashboard cell',
          content: { 'application/json': { schema: resolver(CellSchema) } },
        },
        '404': {
          description: 'Cell or dashboard not found',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ dashboardID: v.string(), cellID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', CellUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboards/:dashboardID/cells/:cellID/view',
    describeRoute({
      operationId: 'GetDashboardsIDCellsIDView',
      tags: ['Cells', 'Dashboards', 'Views'],
      summary: 'Retrieve the view for a cell',
      responses: {
        '200': {
          description: 'A dashboard cells view',
          content: { 'application/json': { schema: resolver(ViewSchema) } },
        },
        '404': {
          description: 'Cell or dashboard not found',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ dashboardID: v.string(), cellID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dashboards/:dashboardID/cells/:cellID/view',
    describeRoute({
      operationId: 'PatchDashboardsIDCellsIDView',
      tags: ['Cells', 'Dashboards', 'Views'],
      summary: 'Update the view for a cell',
      responses: {
        '200': {
          description: 'Updated cell view',
          content: { 'application/json': { schema: resolver(ViewSchema) } },
        },
        '404': {
          description: 'Cell or dashboard not found',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ dashboardID: v.string(), cellID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', ViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboards/:dashboardID/labels',
    describeRoute({
      operationId: 'GetDashboardsIDLabels',
      tags: ['Dashboards'],
      summary: 'List all labels for a dashboard',
      responses: {
        '200': {
          description: 'A list of all labels for a dashboard',
          content: { 'application/json': { schema: resolver(LabelsResponseSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ dashboardID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dashboards/:dashboardID/labels',
    describeRoute({
      operationId: 'PostDashboardsIDLabels',
      tags: ['Dashboards'],
      summary: 'Add a label to a dashboard',
      responses: {
        '201': {
          description: 'The label added to the dashboard',
          content: { 'application/json': { schema: resolver(LabelResponseSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ dashboardID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', LabelMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dashboards/:dashboardID/labels/:labelID',
    describeRoute({
      operationId: 'DeleteDashboardsIDLabelsID',
      tags: ['Dashboards'],
      summary: 'Delete a label from a dashboard',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          description: 'Dashboard not found',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ dashboardID: v.string(), labelID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboards/:dashboardID/members',
    describeRoute({
      operationId: 'GetDashboardsIDMembers',
      tags: ['Dashboards'],
      summary: 'List all dashboard members',
      responses: {
        '200': {
          description: 'A list of users who have member privileges for a dashboard',
          content: { 'application/json': { schema: resolver(ResourceMembersSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ dashboardID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dashboards/:dashboardID/members',
    describeRoute({
      operationId: 'PostDashboardsIDMembers',
      tags: ['Dashboards'],
      summary: 'Add a member to a dashboard',
      responses: {
        '201': {
          description: 'Added to dashboard members',
          content: { 'application/json': { schema: resolver(ResourceMemberSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ dashboardID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', AddResourceMemberRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dashboards/:dashboardID/members/:userID',
    describeRoute({
      operationId: 'DeleteDashboardsIDMembersID',
      tags: ['Dashboards'],
      summary: 'Remove a member from a dashboard',
      responses: {
        '204': { description: 'Member removed' },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ userID: v.string(), dashboardID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboards/:dashboardID/owners',
    describeRoute({
      operationId: 'GetDashboardsIDOwners',
      tags: ['Dashboards'],
      summary: 'List all dashboard owners',
      responses: {
        '200': {
          description: 'A list of users who have owner privileges for a dashboard',
          content: { 'application/json': { schema: resolver(ResourceOwnersSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ dashboardID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dashboards/:dashboardID/owners',
    describeRoute({
      operationId: 'PostDashboardsIDOwners',
      tags: ['Dashboards'],
      summary: 'Add an owner to a dashboard',
      responses: {
        '201': {
          description: 'Added to dashboard owners',
          content: { 'application/json': { schema: resolver(ResourceOwnerSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ dashboardID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', AddResourceMemberRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dashboards/:dashboardID/owners/:userID',
    describeRoute({
      operationId: 'DeleteDashboardsIDOwnersID',
      tags: ['Dashboards'],
      summary: 'Remove an owner from a dashboard',
      responses: {
        '204': { description: 'Owner removed' },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ userID: v.string(), dashboardID: v.string() })),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboards',
    describeRoute({
      operationId: 'GetDashboards',
      tags: ['Dashboards'],
      summary: 'List dashboards',
      description:
        'Lists [dashboards](https://docs.influxdata.com/influxdb/latest/reference/glossary/#dashboard).\n\n#### Related guides\n\n- [Manage dashboards](https://docs.influxdata.com/influxdb/latest/visualize-data/dashboards/).\n',
      responses: {
        '200': {
          description: 'Success. The response body contains dashboards.',
          content: { 'application/json': { schema: resolver(DashboardsSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        descending: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        owner: v.optional(v.string()),
        sortBy: v.optional(v.picklist(['ID', 'CreatedAt', 'UpdatedAt'])),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        orgID: v.optional(v.string()),
        org: v.optional(v.string()),
      }),
    ),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dashboards',
    describeRoute({
      operationId: 'PostDashboards',
      tags: ['Dashboards'],
      summary: 'Create a dashboard',
      responses: {
        '201': {
          description: 'Success. The dashboard is created.',
          content: {
            'application/json': {
              schema: resolver(v.union([DashboardSchema, DashboardWithViewPropertiesSchema])),
            },
          },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    validator('json', CreateDashboardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
