import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateHookOptionSchema,
  CreateLabelOptionSchema,
  CreateOrUpdateSecretOptionSchema,
  CreateOrgOptionSchema,
  CreateProjectColumnOptionSchema,
  CreateProjectOptionSchema,
  CreateProjectWorkflowOptionSchema,
  CreateRepoOptionSchema,
  CreateTeamOptionSchema,
  CreateVariableOptionSchema,
  EditActionRunnerOptionSchema,
  EditHookOptionSchema,
  EditLabelOptionSchema,
  EditOrgOptionSchema,
  EditProjectColumnOptionSchema,
  EditProjectOptionSchema,
  EditProjectWorkflowOptionSchema,
  MoveProjectColumnsOptionSchema,
  MoveProjectIssueOptionSchema,
  RenameOrgOptionSchema,
  TeamSchema,
  UpdateUserAvatarOptionSchema,
  UpdateVariableOptionSchema,
  ActionVariableResponse,
  ActivityFeedsListResponse,
  HookResponse,
  HookListResponse,
  IssueListResponse,
  LabelResponse,
  LabelListResponse,
  OrganizationResponse,
  OrganizationListResponse,
  ProjectResponse,
  ProjectColumnResponse,
  ProjectColumnListResponse,
  ProjectListResponse,
  ProjectWorkflowResponse,
  ProjectWorkflowListResponse,
  RegistrationTokenResponse,
  RepositoryResponse,
  RepositoryListResponse,
  RunnerResponse,
  RunnerListResponse,
  SecretListResponse,
  TeamResponse,
  TeamListResponse,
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

export const orgsHandler = new Hono()
  .get(
    '/orgs',
    describeRoute({
      operationId: 'orgGetAll',
      responses: { '200': OrganizationListResponse },
      summary: 'Get list of organizations',
      tags: ['organization'],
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
    '/orgs',
    describeRoute({
      operationId: 'orgCreate',
      responses: { '201': OrganizationResponse, default: ErrorResponse },
      summary: 'Create an organization',
      tags: ['organization'],
    }),
    validator('json', toStandardSchemaV1(CreateOrgOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org',
    describeRoute({
      operationId: 'orgGet',
      responses: { '200': OrganizationResponse, default: ErrorResponse },
      summary: 'Get an organization',
      tags: ['organization'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ org: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org',
    describeRoute({
      operationId: 'orgDelete',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete an organization',
      tags: ['organization'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ org: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orgs/:org',
    describeRoute({
      operationId: 'orgEdit',
      responses: { '200': OrganizationResponse, default: ErrorResponse },
      summary: 'Edit an organization',
      tags: ['organization'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ org: Type.String() }))),
    validator('json', toStandardSchemaV1(EditOrgOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/actions/jobs',
    describeRoute({
      operationId: 'getOrgWorkflowJobs',
      responses: { '200': WorkflowJobsListResponse, default: ErrorResponse },
      summary: 'Get org-level workflow jobs',
      tags: ['organization'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ org: Type.String() }))),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/actions/runners',
    describeRoute({
      operationId: 'getOrgRunners',
      responses: { '200': RunnerListResponse, default: ErrorResponse },
      summary: 'Get org-level runners',
      tags: ['organization'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ org: Type.String() }))),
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
    '/orgs/:org/actions/runners/registration-token',
    describeRoute({
      operationId: 'orgCreateRunnerRegistrationToken',
      responses: { '200': RegistrationTokenResponse },
      summary: "Get an organization's actions runner registration token",
      tags: ['organization'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ org: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/actions/runners/:runner_id',
    describeRoute({
      operationId: 'getOrgRunner',
      responses: { '200': RunnerResponse, default: ErrorResponse },
      summary: 'Get an org-level runner',
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ org: Type.String(), runner_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/actions/runners/:runner_id',
    describeRoute({
      operationId: 'deleteOrgRunner',
      responses: { '204': { description: 'runner has been deleted' }, default: ErrorResponse },
      summary: 'Delete an org-level runner',
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ org: Type.String(), runner_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orgs/:org/actions/runners/:runner_id',
    describeRoute({
      operationId: 'updateOrgRunner',
      responses: { '200': RunnerResponse, default: ErrorResponse },
      summary: 'Update an org-level runner',
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ org: Type.String(), runner_id: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(EditActionRunnerOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/actions/runs',
    describeRoute({
      operationId: 'getOrgWorkflowRuns',
      responses: { '200': WorkflowRunsListResponse, default: ErrorResponse },
      summary: 'Get org-level workflow runs',
      tags: ['organization'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ org: Type.String() }))),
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
    '/orgs/:org/actions/secrets',
    describeRoute({
      operationId: 'orgListActionsSecrets',
      responses: { '200': SecretListResponse, default: ErrorResponse },
      summary: "List an organization's actions secrets",
      tags: ['organization'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ org: Type.String() }))),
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
  .put(
    '/orgs/:org/actions/secrets/:secretname',
    describeRoute({
      operationId: 'updateOrgSecret',
      responses: {
        '201': { description: 'response when creating a secret' },
        '204': { description: 'response when updating a secret' },
        default: ErrorResponse,
      },
      summary: 'Create or Update a secret value in an organization',
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ org: Type.String(), secretname: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CreateOrUpdateSecretOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/actions/secrets/:secretname',
    describeRoute({
      operationId: 'deleteOrgSecret',
      responses: {
        '204': { description: 'delete one secret of the organization' },
        default: ErrorResponse,
      },
      summary: 'Delete a secret in an organization',
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ org: Type.String(), secretname: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/actions/variables',
    describeRoute({
      operationId: 'getOrgVariablesList',
      responses: { '200': VariableListResponse, default: ErrorResponse },
      summary: 'Get an org-level variables list',
      tags: ['organization'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ org: Type.String() }))),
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
    '/orgs/:org/actions/variables/:variablename',
    describeRoute({
      operationId: 'getOrgVariable',
      responses: { '200': ActionVariableResponse, default: ErrorResponse },
      summary: 'Get an org-level variable',
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ org: Type.String(), variablename: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orgs/:org/actions/variables/:variablename',
    describeRoute({
      operationId: 'updateOrgVariable',
      responses: {
        '201': { description: 'response when updating an org-level variable' },
        '204': { description: 'response when updating an org-level variable' },
        default: ErrorResponse,
      },
      summary: 'Update an org-level variable',
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ org: Type.String(), variablename: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(UpdateVariableOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/actions/variables/:variablename',
    describeRoute({
      operationId: 'createOrgVariable',
      responses: {
        '201': { description: 'successfully created the org-level variable' },
        default: ErrorResponse,
      },
      summary: 'Create an org-level variable',
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ org: Type.String(), variablename: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CreateVariableOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/actions/variables/:variablename',
    describeRoute({
      operationId: 'deleteOrgVariable',
      responses: {
        '200': ActionVariableResponse,
        '201': { description: 'response when deleting a variable' },
        '204': { description: 'response when deleting a variable' },
        default: ErrorResponse,
      },
      summary: 'Delete an org-level variable',
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ org: Type.String(), variablename: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/activities/feeds',
    describeRoute({
      operationId: 'orgListActivityFeeds',
      responses: { '200': ActivityFeedsListResponse, default: ErrorResponse },
      summary: "List an organization's activity feeds",
      tags: ['organization'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ org: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          date: Type.Optional(Type.String({ format: 'date' })),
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
    '/orgs/:org/avatar',
    describeRoute({
      operationId: 'orgUpdateAvatar',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Update Avatar',
      tags: ['organization'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ org: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateUserAvatarOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/avatar',
    describeRoute({
      operationId: 'orgDeleteAvatar',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete Avatar',
      tags: ['organization'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ org: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/blocks',
    describeRoute({
      operationId: 'organizationListBlocks',
      responses: { '200': UserListResponse },
      summary: 'List users blocked by the organization',
      tags: ['organization'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ org: Type.String() }))),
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
    '/orgs/:org/blocks/:username',
    describeRoute({
      operationId: 'organizationCheckUserBlock',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Check if a user is blocked by the organization',
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ org: Type.String(), username: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orgs/:org/blocks/:username',
    describeRoute({
      operationId: 'organizationBlockUser',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Block a user',
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ org: Type.String(), username: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ note: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/blocks/:username',
    describeRoute({
      operationId: 'organizationUnblockUser',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Unblock a user',
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ org: Type.String(), username: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/hooks',
    describeRoute({
      operationId: 'orgListHooks',
      responses: { '200': HookListResponse, default: ErrorResponse },
      summary: "List an organization's webhooks",
      tags: ['organization'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ org: Type.String() }))),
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
    '/orgs/:org/hooks',
    describeRoute({
      operationId: 'orgCreateHook',
      responses: { '201': HookResponse, default: ErrorResponse },
      summary: 'Create a hook',
      tags: ['organization'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ org: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateHookOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/hooks/:id',
    describeRoute({
      operationId: 'orgGetHook',
      responses: { '200': HookResponse, default: ErrorResponse },
      summary: 'Get a hook',
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          org: Type.String(),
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
    '/orgs/:org/hooks/:id',
    describeRoute({
      operationId: 'orgDeleteHook',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a hook',
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          org: Type.String(),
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
    '/orgs/:org/hooks/:id',
    describeRoute({
      operationId: 'orgEditHook',
      responses: { '200': HookResponse, default: ErrorResponse },
      summary: 'Update a hook',
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          org: Type.String(),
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
    '/orgs/:org/labels',
    describeRoute({
      operationId: 'orgListLabels',
      responses: { '200': LabelListResponse, default: ErrorResponse },
      summary: "List an organization's labels",
      tags: ['organization'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ org: Type.String() }))),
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
    '/orgs/:org/labels',
    describeRoute({
      operationId: 'orgCreateLabel',
      responses: { '201': LabelResponse, default: ErrorResponse },
      summary: 'Create a label for an organization',
      tags: ['organization'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ org: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateLabelOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/labels/:id',
    describeRoute({
      operationId: 'orgGetLabel',
      responses: { '200': LabelResponse, default: ErrorResponse },
      summary: 'Get a single label',
      tags: ['organization'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ org: Type.String(), id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/labels/:id',
    describeRoute({
      operationId: 'orgDeleteLabel',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a label',
      tags: ['organization'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ org: Type.String(), id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orgs/:org/labels/:id',
    describeRoute({
      operationId: 'orgEditLabel',
      responses: { '200': LabelResponse, default: ErrorResponse },
      summary: 'Update a label',
      tags: ['organization'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ org: Type.String(), id: Type.String() }))),
    validator('json', toStandardSchemaV1(EditLabelOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/members',
    describeRoute({
      operationId: 'orgListMembers',
      responses: { '200': UserListResponse, default: ErrorResponse },
      summary: "List an organization's members",
      tags: ['organization'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ org: Type.String() }))),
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
    '/orgs/:org/members/:username',
    describeRoute({
      operationId: 'orgIsMember',
      responses: {
        '204': { description: 'user is a member' },
        '303': { description: 'redirection to /orgs/{org}/public_members/{username}' },
        default: ErrorResponse,
      },
      summary: 'Check if a user is a member of an organization',
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ org: Type.String(), username: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/members/:username',
    describeRoute({
      operationId: 'orgDeleteMember',
      responses: { '204': { description: 'member removed' }, default: ErrorResponse },
      summary: 'Remove a member from an organization',
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ org: Type.String(), username: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/projects',
    describeRoute({
      operationId: 'orgListProjects',
      responses: { '200': ProjectListResponse, default: ErrorResponse },
      summary: "List an organization's projects",
      tags: ['organization'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ org: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          state: Type.Optional(
            Type.Union([Type.Literal('open'), Type.Literal('closed'), Type.Literal('all')], {
              default: 'open',
            }),
          ),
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
    '/orgs/:org/projects',
    describeRoute({
      operationId: 'orgCreateProject',
      responses: { '201': ProjectResponse, default: ErrorResponse },
      summary: 'Create a project owned by an organization',
      tags: ['organization'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ org: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateProjectOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/projects/:id',
    describeRoute({
      operationId: 'orgGetProject',
      responses: { '200': ProjectResponse, default: ErrorResponse },
      summary: 'Get a project',
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          org: Type.String(),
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
    '/orgs/:org/projects/:id',
    describeRoute({
      operationId: 'orgDeleteProject',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a project',
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          org: Type.String(),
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
    '/orgs/:org/projects/:id',
    describeRoute({
      operationId: 'orgEditProject',
      responses: { '200': ProjectResponse, default: ErrorResponse },
      summary: 'Edit a project',
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          org: Type.String(),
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
    validator('json', toStandardSchemaV1(EditProjectOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/projects/:id/columns',
    describeRoute({
      operationId: 'orgListProjectColumns',
      responses: { '200': ProjectColumnListResponse, default: ErrorResponse },
      summary: "List a project's columns",
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          org: Type.String(),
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
    '/orgs/:org/projects/:id/columns',
    describeRoute({
      operationId: 'orgCreateProjectColumn',
      responses: { '201': ProjectColumnResponse, default: ErrorResponse },
      summary: 'Create a column in a project',
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          org: Type.String(),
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
    validator('json', toStandardSchemaV1(CreateProjectColumnOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/projects/:id/columns/move',
    describeRoute({
      description:
        'Reorders every column of the project at once. The body lists all column IDs in their new order.',
      operationId: 'orgMoveProjectColumns',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: "Reorder a project's columns",
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          org: Type.String(),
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
    validator('json', toStandardSchemaV1(MoveProjectColumnsOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/projects/:id/columns/:column_id',
    describeRoute({
      operationId: 'orgGetProjectColumn',
      responses: { '200': ProjectColumnResponse, default: ErrorResponse },
      summary: 'Get a project column',
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          org: Type.String(),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          column_id: Codec(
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
    '/orgs/:org/projects/:id/columns/:column_id',
    describeRoute({
      description:
        'The default column cannot be deleted while it is still the column new issues land in.',
      operationId: 'orgDeleteProjectColumn',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a project column',
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          org: Type.String(),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          column_id: Codec(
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
    '/orgs/:org/projects/:id/columns/:column_id',
    describeRoute({
      operationId: 'orgEditProjectColumn',
      responses: { '200': ProjectColumnResponse, default: ErrorResponse },
      summary: 'Edit a project column',
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          org: Type.String(),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          column_id: Codec(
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
    validator('json', toStandardSchemaV1(EditProjectColumnOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/projects/:id/columns/:column_id/default',
    describeRoute({
      description: 'The default column is where newly assigned issues land.',
      operationId: 'orgSetDefaultProjectColumn',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: "Set a project's default column",
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          org: Type.String(),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          column_id: Codec(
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
  .get(
    '/orgs/:org/projects/:id/columns/:column_id/issues',
    describeRoute({
      operationId: 'orgListProjectColumnIssues',
      responses: { '200': IssueListResponse, default: ErrorResponse },
      summary: 'List the issues in a project column',
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          org: Type.String(),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          column_id: Codec(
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
    '/orgs/:org/projects/:id/columns/:column_id/issues/:issue_id',
    describeRoute({
      description:
        'Assigns the issue to the project if it is not a member yet, then places it in the column.',
      operationId: 'orgAddIssueToProjectColumn',
      responses: { '201': EmptyResponse, default: ErrorResponse },
      summary: 'Add an issue to a project column',
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          org: Type.String(),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          column_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          issue_id: Codec(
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
    '/orgs/:org/projects/:id/columns/:column_id/issues/:issue_id',
    describeRoute({
      operationId: 'orgRemoveIssueFromProjectColumn',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Remove an issue from a project column',
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          org: Type.String(),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          column_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          issue_id: Codec(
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
    '/orgs/:org/projects/:id/issues/:issue_id/move',
    describeRoute({
      operationId: 'orgMoveProjectIssue',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: "Move an issue between a project's columns",
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          org: Type.String(),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          issue_id: Codec(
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
    validator('json', toStandardSchemaV1(MoveProjectIssueOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/projects/:id/workflows',
    describeRoute({
      operationId: 'orgListProjectWorkflows',
      responses: { '200': ProjectWorkflowListResponse, default: ErrorResponse },
      summary: "List a project's workflows",
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          org: Type.String(),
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
    '/orgs/:org/projects/:id/workflows',
    describeRoute({
      operationId: 'orgCreateProjectWorkflow',
      responses: { '201': ProjectWorkflowResponse, default: ErrorResponse },
      summary: 'Create a project workflow',
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          org: Type.String(),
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
    validator('json', toStandardSchemaV1(CreateProjectWorkflowOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/projects/:id/workflows/:workflow_id',
    describeRoute({
      operationId: 'orgGetProjectWorkflow',
      responses: { '200': ProjectWorkflowResponse, default: ErrorResponse },
      summary: 'Get a project workflow',
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          org: Type.String(),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          workflow_id: Codec(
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
    '/orgs/:org/projects/:id/workflows/:workflow_id',
    describeRoute({
      operationId: 'orgDeleteProjectWorkflow',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a project workflow',
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          org: Type.String(),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          workflow_id: Codec(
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
    '/orgs/:org/projects/:id/workflows/:workflow_id',
    describeRoute({
      operationId: 'orgEditProjectWorkflow',
      responses: { '200': ProjectWorkflowResponse, default: ErrorResponse },
      summary: 'Edit a project workflow',
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          org: Type.String(),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          workflow_id: Codec(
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
    validator('json', toStandardSchemaV1(EditProjectWorkflowOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/public_members',
    describeRoute({
      operationId: 'orgListPublicMembers',
      responses: { '200': UserListResponse, default: ErrorResponse },
      summary: "List an organization's public members",
      tags: ['organization'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ org: Type.String() }))),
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
    '/orgs/:org/public_members/:username',
    describeRoute({
      operationId: 'orgIsPublicMember',
      responses: { '204': { description: 'user is a public member' }, default: ErrorResponse },
      summary: 'Check if a user is a public member of an organization',
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ org: Type.String(), username: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orgs/:org/public_members/:username',
    describeRoute({
      operationId: 'orgPublicizeMember',
      responses: { '204': { description: 'membership publicized' }, default: ErrorResponse },
      summary: "Publicize a user's membership",
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ org: Type.String(), username: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/public_members/:username',
    describeRoute({
      operationId: 'orgConcealMember',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: "Conceal a user's membership",
      tags: ['organization'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ org: Type.String(), username: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orgs/:org/rename',
    describeRoute({
      operationId: 'renameOrg',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Rename an organization',
      tags: ['organization'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ org: Type.String() }))),
    validator('json', toStandardSchemaV1(RenameOrgOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/repos',
    describeRoute({
      operationId: 'orgListRepos',
      responses: { '200': RepositoryListResponse, default: ErrorResponse },
      summary: "List an organization's repos",
      tags: ['organization'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ org: Type.String() }))),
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
    '/orgs/:org/repos',
    describeRoute({
      operationId: 'createOrgRepo',
      responses: { '201': RepositoryResponse, default: ErrorResponse },
      summary: 'Create a repository in an organization',
      tags: ['organization'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ org: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateRepoOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orgs/:org/repos',
    describeRoute({
      operationId: 'orgDeleteRepos',
      responses: { '202': EmptyResponse, '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete all repositories in an organization',
      tags: ['organization'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ org: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/teams',
    describeRoute({
      operationId: 'orgListTeams',
      responses: { '200': TeamListResponse, default: ErrorResponse },
      summary: "List an organization's teams",
      tags: ['organization'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ org: Type.String() }))),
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
    '/orgs/:org/teams',
    describeRoute({
      operationId: 'orgCreateTeam',
      responses: { '201': TeamResponse, default: ErrorResponse },
      summary: 'Create a team',
      tags: ['organization'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ org: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateTeamOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orgs/:org/teams/search',
    describeRoute({
      operationId: 'teamSearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(Type.Array(TeamSchema)),
                    ok: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
            },
          },
          description: 'SearchResults of a successful search',
        },
        default: ErrorResponse,
      },
      summary: 'Search for teams within an organization',
      tags: ['organization'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ org: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String()),
          include_desc: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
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
