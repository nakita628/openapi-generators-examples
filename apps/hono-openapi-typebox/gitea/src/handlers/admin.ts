import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateHookOptionSchema,
  CreateKeyOptionSchema,
  CreateOrgOptionSchema,
  CreateRepoOptionSchema,
  CreateUserOptionSchema,
  CreateVariableOptionSchema,
  EditActionRunnerOptionSchema,
  EditHookOptionSchema,
  EditUserOptionSchema,
  RenameUserOptionSchema,
  UpdateVariableOptionSchema,
  UserBadgeOptionSchema,
  ActionVariableResponse,
  BadgeListResponse,
  CronListResponse,
  EmailListResponse,
  HookResponse,
  HookListResponse,
  OrganizationResponse,
  OrganizationListResponse,
  PackageListResponse,
  PublicKeyResponse,
  RegistrationTokenResponse,
  RepositoryResponse,
  RunnerResponse,
  RunnerListResponse,
  UserResponse,
  UserListResponse,
  VariableListResponse,
  WorkflowJobsListResponse,
  WorkflowRunsListResponse,
  EmptyResponse,
  ErrorResponse,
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

export const adminHandler = new Hono()
  .get(
    '/admin/actions/jobs',
    describeRoute({
      operationId: 'listAdminWorkflowJobs',
      responses: { '200': WorkflowJobsListResponse, default: ErrorResponse },
      summary: 'Lists all jobs',
      tags: ['admin'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(Type.String()),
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
          limit: Type.Optional(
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
          sort: Type.Optional(Type.String()),
          order: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/actions/runners',
    describeRoute({
      operationId: 'getAdminRunners',
      responses: { '200': RunnerListResponse, default: ErrorResponse },
      summary: 'Get all runners',
      tags: ['admin'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          disabled: Type.Optional(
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
  .post(
    '/admin/actions/runners/registration-token',
    describeRoute({
      operationId: 'adminCreateRunnerRegistrationToken',
      responses: { '200': RegistrationTokenResponse },
      summary: 'Get a global actions runner registration token',
      tags: ['admin'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/actions/runners/:runner_id',
    describeRoute({
      operationId: 'getAdminRunner',
      responses: { '200': RunnerResponse, default: ErrorResponse },
      summary: 'Get a global runner',
      tags: ['admin'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ runner_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/actions/runners/:runner_id',
    describeRoute({
      operationId: 'deleteAdminRunner',
      responses: { '204': { description: 'runner has been deleted' }, default: ErrorResponse },
      summary: 'Delete a global runner',
      tags: ['admin'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ runner_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/actions/runners/:runner_id',
    describeRoute({
      operationId: 'updateAdminRunner',
      responses: { '200': RunnerResponse, default: ErrorResponse },
      summary: 'Update a global runner',
      tags: ['admin'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ runner_id: Type.String() }))),
    validator('json', toStandardSchemaV1(EditActionRunnerOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/actions/runs',
    describeRoute({
      operationId: 'listAdminWorkflowRuns',
      responses: { '200': WorkflowRunsListResponse, default: ErrorResponse },
      summary: 'Lists all runs',
      tags: ['admin'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          event: Type.Optional(Type.String()),
          branch: Type.Optional(Type.String()),
          status: Type.Optional(Type.String()),
          actor: Type.Optional(Type.String()),
          head_sha: Type.Optional(Type.String()),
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
          limit: Type.Optional(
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
  .get(
    '/admin/actions/variables',
    describeRoute({
      operationId: 'getAdminVariablesList',
      responses: { '200': VariableListResponse, default: ErrorResponse },
      summary: 'Get the instance-level variables list',
      tags: ['admin'],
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
          limit: Type.Optional(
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
  .get(
    '/admin/actions/variables/:variablename',
    describeRoute({
      operationId: 'getAdminVariable',
      responses: { '200': ActionVariableResponse, default: ErrorResponse },
      summary: 'Get an instance-level variable',
      tags: ['admin'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ variablename: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/actions/variables/:variablename',
    describeRoute({
      operationId: 'updateAdminVariable',
      responses: {
        '204': { description: 'response when updating an instance-level variable' },
        default: ErrorResponse,
      },
      summary: 'Update an instance-level variable',
      tags: ['admin'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ variablename: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateVariableOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/actions/variables/:variablename',
    describeRoute({
      operationId: 'createAdminVariable',
      responses: {
        '201': { description: 'successfully created the instance-level variable' },
        default: ErrorResponse,
      },
      summary: 'Create an instance-level variable',
      tags: ['admin'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ variablename: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateVariableOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/actions/variables/:variablename',
    describeRoute({
      operationId: 'deleteAdminVariable',
      responses: {
        '204': { description: 'response when deleting an instance-level variable' },
        default: ErrorResponse,
      },
      summary: 'Delete an instance-level variable',
      tags: ['admin'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ variablename: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/cron',
    describeRoute({
      operationId: 'adminCronList',
      responses: { '200': CronListResponse, default: ErrorResponse },
      summary: 'List cron tasks',
      tags: ['admin'],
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
          limit: Type.Optional(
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
    '/admin/cron/:task',
    describeRoute({
      operationId: 'adminCronRun',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Run cron task',
      tags: ['admin'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ task: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/emails',
    describeRoute({
      operationId: 'adminGetAllEmails',
      responses: { '200': EmailListResponse, default: ErrorResponse },
      summary: 'List all emails',
      tags: ['admin'],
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
          limit: Type.Optional(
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
  .get(
    '/admin/emails/search',
    describeRoute({
      operationId: 'adminSearchEmails',
      responses: { '200': EmailListResponse, default: ErrorResponse },
      summary: 'Search all emails',
      tags: ['admin'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String()),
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
          limit: Type.Optional(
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
  .get(
    '/admin/hooks',
    describeRoute({
      operationId: 'adminListHooks',
      responses: { '200': HookListResponse },
      summary: "List system's webhooks",
      tags: ['admin'],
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
          limit: Type.Optional(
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
          type: Type.Optional(
            Type.Union([Type.Literal('system'), Type.Literal('default'), Type.Literal('all')], {
              default: 'system',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/hooks',
    describeRoute({
      operationId: 'adminCreateHook',
      responses: { '201': HookResponse },
      summary: 'Create a hook',
      tags: ['admin'],
    }),
    validator('json', toStandardSchemaV1(CreateHookOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/hooks/:id',
    describeRoute({
      operationId: 'adminGetHook',
      responses: { '200': HookResponse },
      summary: 'Get a hook',
      tags: ['admin'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/hooks/:id',
    describeRoute({
      operationId: 'adminDeleteHook',
      responses: { '204': EmptyResponse },
      summary: 'Delete a hook',
      tags: ['admin'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/hooks/:id',
    describeRoute({
      operationId: 'adminEditHook',
      responses: { '200': HookResponse },
      summary: 'Update a hook',
      tags: ['admin'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EditHookOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/orgs',
    describeRoute({
      operationId: 'adminGetAllOrgs',
      responses: { '200': OrganizationListResponse, default: ErrorResponse },
      summary: 'List all organizations',
      tags: ['admin'],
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
          limit: Type.Optional(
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
  .get(
    '/admin/packages',
    describeRoute({
      operationId: 'adminListPackages',
      responses: { '200': PackageListResponse, default: ErrorResponse },
      summary: 'List all packages',
      tags: ['admin'],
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
          limit: Type.Optional(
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
          type: Type.Optional(
            Type.Union([
              Type.Literal('alpine'),
              Type.Literal('arch'),
              Type.Literal('cargo'),
              Type.Literal('chef'),
              Type.Literal('composer'),
              Type.Literal('conan'),
              Type.Literal('conda'),
              Type.Literal('container'),
              Type.Literal('cran'),
              Type.Literal('debian'),
              Type.Literal('generic'),
              Type.Literal('go'),
              Type.Literal('helm'),
              Type.Literal('maven'),
              Type.Literal('npm'),
              Type.Literal('nuget'),
              Type.Literal('pub'),
              Type.Literal('pypi'),
              Type.Literal('rpm'),
              Type.Literal('rubygems'),
              Type.Literal('swift'),
              Type.Literal('terraform'),
              Type.Literal('terraform-module'),
              Type.Literal('vagrant'),
            ]),
          ),
          q: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users',
    describeRoute({
      operationId: 'adminSearchUsers',
      responses: { '200': UserListResponse, default: ErrorResponse },
      summary: 'Search users according filter conditions',
      tags: ['admin'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          source_id: Type.Optional(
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
          login_name: Type.Optional(Type.String()),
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
          limit: Type.Optional(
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
          sort: Type.Optional(Type.String()),
          order: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          visibility: Type.Optional(Type.String()),
          is_active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          is_admin: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          is_restricted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          is_2fa_enabled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          is_prohibit_login: Type.Optional(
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
  .post(
    '/admin/users',
    describeRoute({
      operationId: 'adminCreateUser',
      responses: { '201': UserResponse, default: ErrorResponse },
      summary: 'Create a user',
      tags: ['admin'],
    }),
    validator('json', toStandardSchemaV1(CreateUserOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/:username',
    describeRoute({
      operationId: 'adminDeleteUser',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a user',
      tags: ['admin'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          purge: Type.Optional(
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
  .patch(
    '/admin/users/:username',
    describeRoute({
      operationId: 'adminEditUser',
      responses: { '200': UserResponse, default: ErrorResponse },
      summary: 'Edit an existing user',
      tags: ['admin'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    validator('json', toStandardSchemaV1(EditUserOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:username/badges',
    describeRoute({
      operationId: 'adminListUserBadges',
      responses: { '200': BadgeListResponse, default: ErrorResponse },
      summary: "List a user's badges",
      tags: ['admin'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/users/:username/badges',
    describeRoute({
      operationId: 'adminAddUserBadges',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Add a badge to a user',
      tags: ['admin'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    validator('json', toStandardSchemaV1(UserBadgeOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/:username/badges',
    describeRoute({
      operationId: 'adminDeleteUserBadges',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Remove a badge from a user',
      tags: ['admin'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    validator('json', toStandardSchemaV1(UserBadgeOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/users/:username/keys',
    describeRoute({
      operationId: 'adminCreatePublicKey',
      responses: { '201': PublicKeyResponse, default: ErrorResponse },
      summary: 'Add a public key on behalf of a user',
      tags: ['admin'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateKeyOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/:username/keys/:id',
    describeRoute({
      operationId: 'adminDeleteUserPublicKey',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: "Delete a user's public key",
      tags: ['admin'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/users/:username/orgs',
    describeRoute({
      operationId: 'adminCreateOrg',
      responses: { '201': OrganizationResponse, default: ErrorResponse },
      summary: 'Create an organization',
      tags: ['admin'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateOrgOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/users/:username/rename',
    describeRoute({
      operationId: 'adminRenameUser',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Rename a user',
      tags: ['admin'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    validator('json', toStandardSchemaV1(RenameUserOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/users/:username/repos',
    describeRoute({
      operationId: 'adminCreateRepo',
      responses: { '201': RepositoryResponse, default: ErrorResponse },
      summary: 'Create a repository on behalf of a user',
      tags: ['admin'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateRepoOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
