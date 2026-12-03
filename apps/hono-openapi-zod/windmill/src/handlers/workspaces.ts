import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(z.array(WorkspaceSchema)) } },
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
          content: { 'application/json': { schema: resolver(z.boolean()) } },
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
              schema: resolver(z.record(z.string(), z.enum(['active', 'archived', 'deleted']))),
            },
          },
        },
      },
    }),
    validator('json', z.object({ workspace_ids: z.array(z.string()) })),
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
          content: { 'application/json': { schema: resolver(z.record(z.string(), z.int())) } },
        },
      },
    }),
    validator('json', z.object({ workspace_ids: z.array(z.string()) })),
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
          content: { 'application/json': { schema: resolver(z.array(WorkspaceSchema)) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
          content: { 'text/plain': { schema: resolver(z.string()) } },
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
          content: { 'text/plain': { schema: resolver(z.boolean()) } },
        },
      },
    }),
    validator('json', z.object({ id: z.string() })),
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
          content: { 'text/plain': { schema: resolver(z.boolean()) } },
        },
      },
    }),
    validator('json', z.object({ id: z.string(), username: z.string() })),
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
          content: { 'text/plain': { schema: resolver(z.string()) } },
        },
      },
    }),
    validator('param', z.object({ workspace: z.string() })),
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
          content: { 'text/plain': { schema: resolver(z.string()) } },
        },
      },
    }),
    validator('param', z.object({ workspace: z.string() })),
    validator('query', z.object({ only_delete_forks: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
