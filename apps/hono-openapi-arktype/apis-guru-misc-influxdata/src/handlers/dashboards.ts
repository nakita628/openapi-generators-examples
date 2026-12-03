import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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

export const dashboardsHandler = new Hono()
  .get(
    '/dashboards',
    describeRoute({
      operationId: 'GetDashboards',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DashboardsSchema) } },
          description: 'All dashboards',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all dashboards',
      tags: ['Dashboards'],
    }),
    validator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'descending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'owner?': 'string',
        'sortBy?': "'ID' | 'CreatedAt' | 'UpdatedAt'",
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'orgID?': 'string',
        'org?': 'string',
      }),
    ),
    validator('header', type({ 'zap-trace-span?': 'string' })),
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
              schema: resolver(type(DashboardSchema).or(DashboardWithViewPropertiesSchema)),
            },
          },
          description: 'Added dashboard',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Create a dashboard',
      tags: ['Dashboards'],
    }),
    validator('header', type({ 'zap-trace-span?': 'string' })),
    validator('json', CreateDashboardRequestSchema),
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
              schema: resolver(type(DashboardSchema).or(DashboardWithViewPropertiesSchema)),
            },
          },
          description: 'Retrieve a single dashboard',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Dashboard not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve a Dashboard',
      tags: ['Dashboards'],
    }),
    validator('param', type({ dashboardID: 'string' })),
    validator('query', type({ 'include?': "'properties'" })),
    validator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dashboards/:dashboardID',
    describeRoute({
      operationId: 'DeleteDashboardsID',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Dashboard not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a dashboard',
      tags: ['Dashboards'],
    }),
    validator('param', type({ dashboardID: 'string' })),
    validator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dashboards/:dashboardID',
    describeRoute({
      operationId: 'PatchDashboardsID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DashboardSchema) } },
          description: 'Updated dashboard',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Dashboard not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Update a dashboard',
      tags: ['Dashboards'],
    }),
    validator('param', type({ dashboardID: 'string' })),
    validator('header', type({ 'zap-trace-span?': 'string' })),
    validator(
      'json',
      type({
        'cells?': CellWithViewPropertiesSchema.describe(
          'optional, when provided will replace all existing cells with the cells provided',
        ),
        'description?': type('string').describe(
          'optional, when provided will replace the description',
        ),
        'name?': type('string').describe('optional, when provided will replace the name'),
      }),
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
          content: { 'application/json': { schema: resolver(DashboardSchema) } },
          description: 'Replaced dashboard cells',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Dashboard not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Replace cells in a dashboard',
      tags: ['Cells', 'Dashboards'],
    }),
    validator('param', type({ dashboardID: 'string' })),
    validator('header', type({ 'zap-trace-span?': 'string' })),
    validator('json', CellsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dashboards/:dashboardID/cells',
    describeRoute({
      operationId: 'PostDashboardsIDCells',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(CellSchema) } },
          description: 'Cell successfully added',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Dashboard not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Create a dashboard cell',
      tags: ['Cells', 'Dashboards'],
    }),
    validator('param', type({ dashboardID: 'string' })),
    validator('header', type({ 'zap-trace-span?': 'string' })),
    validator('json', CreateCellSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dashboards/:dashboardID/cells/:cellID',
    describeRoute({
      operationId: 'DeleteDashboardsIDCellsID',
      responses: {
        '204': { description: 'Cell successfully deleted' },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Cell or dashboard not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a dashboard cell',
      tags: ['Cells', 'Dashboards'],
    }),
    validator('param', type({ dashboardID: 'string', cellID: 'string' })),
    validator('header', type({ 'zap-trace-span?': 'string' })),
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
          content: { 'application/json': { schema: resolver(CellSchema) } },
          description: 'Updated dashboard cell',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Cell or dashboard not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Update the non-positional information related to a cell',
      tags: ['Cells', 'Dashboards'],
    }),
    validator('param', type({ dashboardID: 'string', cellID: 'string' })),
    validator('header', type({ 'zap-trace-span?': 'string' })),
    validator('json', CellUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboards/:dashboardID/cells/:cellID/view',
    describeRoute({
      operationId: 'GetDashboardsIDCellsIDView',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ViewSchema) } },
          description: 'A dashboard cells view',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Cell or dashboard not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve the view for a cell',
      tags: ['Cells', 'Dashboards', 'Views'],
    }),
    validator('param', type({ dashboardID: 'string', cellID: 'string' })),
    validator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dashboards/:dashboardID/cells/:cellID/view',
    describeRoute({
      operationId: 'PatchDashboardsIDCellsIDView',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ViewSchema) } },
          description: 'Updated cell view',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Cell or dashboard not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Update the view for a cell',
      tags: ['Cells', 'Dashboards', 'Views'],
    }),
    validator('param', type({ dashboardID: 'string', cellID: 'string' })),
    validator('header', type({ 'zap-trace-span?': 'string' })),
    validator('json', ViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboards/:dashboardID/labels',
    describeRoute({
      operationId: 'GetDashboardsIDLabels',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LabelsResponseSchema) } },
          description: 'A list of all labels for a dashboard',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all labels for a dashboard',
      tags: ['Dashboards'],
    }),
    validator('param', type({ dashboardID: 'string' })),
    validator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dashboards/:dashboardID/labels',
    describeRoute({
      operationId: 'PostDashboardsIDLabels',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LabelResponseSchema) } },
          description: 'The label added to the dashboard',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add a label to a dashboard',
      tags: ['Dashboards'],
    }),
    validator('param', type({ dashboardID: 'string' })),
    validator('header', type({ 'zap-trace-span?': 'string' })),
    validator('json', LabelMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dashboards/:dashboardID/labels/:labelID',
    describeRoute({
      operationId: 'DeleteDashboardsIDLabelsID',
      responses: {
        '204': { description: 'Delete has been accepted' },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Dashboard not found',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Delete a label from a dashboard',
      tags: ['Dashboards'],
    }),
    validator('param', type({ dashboardID: 'string', labelID: 'string' })),
    validator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboards/:dashboardID/members',
    describeRoute({
      operationId: 'GetDashboardsIDMembers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResourceMembersSchema) } },
          description: 'A list of users who have member privileges for a dashboard',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all dashboard members',
      tags: ['Dashboards'],
    }),
    validator('param', type({ dashboardID: 'string' })),
    validator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dashboards/:dashboardID/members',
    describeRoute({
      operationId: 'PostDashboardsIDMembers',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ResourceMemberSchema) } },
          description: 'Added to dashboard members',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add a member to a dashboard',
      tags: ['Dashboards'],
    }),
    validator('param', type({ dashboardID: 'string' })),
    validator('header', type({ 'zap-trace-span?': 'string' })),
    validator('json', AddResourceMemberRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dashboards/:dashboardID/members/:userID',
    describeRoute({
      operationId: 'DeleteDashboardsIDMembersID',
      responses: {
        '204': { description: 'Member removed' },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Remove a member from a dashboard',
      tags: ['Dashboards'],
    }),
    validator('param', type({ userID: 'string', dashboardID: 'string' })),
    validator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dashboards/:dashboardID/owners',
    describeRoute({
      operationId: 'GetDashboardsIDOwners',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResourceOwnersSchema) } },
          description: 'A list of users who have owner privileges for a dashboard',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'List all dashboard owners',
      tags: ['Dashboards'],
    }),
    validator('param', type({ dashboardID: 'string' })),
    validator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dashboards/:dashboardID/owners',
    describeRoute({
      operationId: 'PostDashboardsIDOwners',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ResourceOwnerSchema) } },
          description: 'Added to dashboard owners',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Add an owner to a dashboard',
      tags: ['Dashboards'],
    }),
    validator('param', type({ dashboardID: 'string' })),
    validator('header', type({ 'zap-trace-span?': 'string' })),
    validator('json', AddResourceMemberRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dashboards/:dashboardID/owners/:userID',
    describeRoute({
      operationId: 'DeleteDashboardsIDOwnersID',
      responses: {
        '204': { description: 'Owner removed' },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Remove an owner from a dashboard',
      tags: ['Dashboards'],
    }),
    validator('param', type({ userID: 'string', dashboardID: 'string' })),
    validator('header', type({ 'zap-trace-span?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
