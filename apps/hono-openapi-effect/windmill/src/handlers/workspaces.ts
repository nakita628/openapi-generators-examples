import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(WorkspaceSchema))),
            },
          },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserWorkspaceListSchema)),
            },
          },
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Literals(['active', 'archived', 'deleted'])),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ workspace_ids: Schema.Array(Schema.String) })),
    ),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ workspace_ids: Schema.Array(Schema.String) })),
    ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(WorkspaceSchema))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CreateWorkspaceSchema)),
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
          content: {
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
          content: {
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, username: Schema.String })),
    ),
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
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String }))),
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
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          only_delete_forks: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
