import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { UserWorkspaceListSchema, CreateWorkspaceSchema, WorkspaceSchema } from '../components'

export const workspacesHandler = new Hono()
  .get(
    '/workspaces/list',
    describeRoute({
      summary: 'list all workspaces visible to me',
      operationId: 'listWorkspaces',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'all workspaces',
          content: { 'application/json': { schema: resolver(type(WorkspaceSchema).array()) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/allowed_domain_auto_invite',
    describeRoute({
      summary: 'is domain allowed for auto invi',
      operationId: 'isDomainAllowed',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'domain allowed or not',
          content: { 'application/json': { schema: resolver(type('boolean')) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/users',
    describeRoute({
      summary: 'list all workspaces visible to me with user info',
      operationId: 'listUserWorkspaces',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'workspace with associated username',
          content: { 'application/json': { schema: resolver(UserWorkspaceListSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/session_workspace_status',
    describeRoute({
      summary: 'get the lifecycle status of workspaces referenced by client-side sessions',
      operationId: 'getSessionWorkspaceStatus',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'map of workspace id to status (active, archived, or deleted)',
          content: {
            'application/json': {
              schema: resolver(type({ '[string]': "'active' | 'archived' | 'deleted'" })),
            },
          },
        },
      },
    }),
    validator('json', type({ workspace_ids: 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/session_workspace_retention',
    describeRoute({
      summary: 'get the AI session retention of workspaces referenced by client-side sessions',
      operationId: 'getSessionWorkspaceRetention',
      tags: ['workspace'],
      responses: {
        '200': {
          description:
            'map of workspace id to its `ai_config.sessions_retention_days`; a workspace without a retention, or one the caller cannot be authenticated into, is absent',
          content: {
            'application/json': { schema: resolver(type({ '[string]': 'number.integer' })) },
          },
        },
      },
    }),
    validator('json', type({ workspace_ids: 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/list_as_superadmin',
    describeRoute({
      summary: 'list all workspaces as super admin (require to be super admin)',
      operationId: 'listWorkspacesAsSuperAdmin',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'workspaces',
          content: { 'application/json': { schema: resolver(type(WorkspaceSchema).array()) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/create',
    describeRoute({
      summary: 'create workspace',
      operationId: 'createWorkspace',
      tags: ['workspace'],
      responses: {
        '201': {
          description: 'token created',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('json', CreateWorkspaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/exists',
    describeRoute({
      summary: 'exists workspace',
      operationId: 'existsWorkspace',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('boolean')) } },
        },
      },
    }),
    validator('json', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/exists_username',
    describeRoute({
      summary: 'exists username',
      operationId: 'existsUsername',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('boolean')) } },
        },
      },
    }),
    validator('json', type({ id: 'string', username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/unarchive/:workspace',
    describeRoute({
      summary: 'unarchive workspace',
      operationId: 'unarchiveWorkspace',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/delete/:workspace',
    describeRoute({
      summary: 'delete workspace (require super admin)',
      operationId: 'deleteWorkspace',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'only_delete_forks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
