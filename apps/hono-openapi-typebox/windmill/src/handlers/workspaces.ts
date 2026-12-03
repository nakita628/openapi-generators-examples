import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { UserWorkspaceListSchema, CreateWorkspaceSchema, WorkspaceSchema } from '../components'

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
              schema: resolver(toStandardSchemaV1(Type.Array(WorkspaceSchema))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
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
            'application/json': { schema: resolver(toStandardSchemaV1(UserWorkspaceListSchema)) },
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
                toStandardSchemaV1(
                  Type.Record(
                    Type.String(),
                    Type.Union([
                      Type.Literal('active'),
                      Type.Literal('archived'),
                      Type.Literal('deleted'),
                    ]),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ workspace_ids: Type.Array(Type.String()) })),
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
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Integer()))),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ workspace_ids: Type.Array(Type.String()) })),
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
              schema: resolver(toStandardSchemaV1(Type.Array(WorkspaceSchema))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateWorkspaceSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
        },
      },
    }),
    validator('json', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ id: Type.String(), username: Type.String() })),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          only_delete_forks: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
