import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateEmailOptionSchema,
  CreateGPGKeyOptionSchema,
  CreateHookOptionSchema,
  CreateKeyOptionSchema,
  CreateOAuth2ApplicationOptionsSchema,
  CreateOrUpdateSecretOptionSchema,
  CreateProjectColumnOptionSchema,
  CreateProjectOptionSchema,
  CreateProjectWorkflowOptionSchema,
  CreateRepoOptionSchema,
  CreateVariableOptionSchema,
  DeleteEmailOptionSchema,
  EditActionRunnerOptionSchema,
  EditHookOptionSchema,
  EditProjectColumnOptionSchema,
  EditProjectOptionSchema,
  EditProjectWorkflowOptionSchema,
  MoveProjectColumnsOptionSchema,
  MoveProjectIssueOptionSchema,
  UpdateUserAvatarOptionSchema,
  UpdateVariableOptionSchema,
  UserSettingsOptionsSchema,
  ActionVariableResponse,
  EmailListResponse,
  GPGKeyResponse,
  GPGKeyListResponse,
  HookResponse,
  HookListResponse,
  IssueListResponse,
  OAuth2ApplicationResponse,
  OAuth2ApplicationListResponse,
  OrganizationListResponse,
  ProjectResponse,
  ProjectColumnResponse,
  ProjectColumnListResponse,
  ProjectListResponse,
  ProjectWorkflowResponse,
  ProjectWorkflowListResponse,
  PublicKeyResponse,
  PublicKeyListResponse,
  RegistrationTokenResponse,
  RepositoryResponse,
  RepositoryListResponse,
  RunnerResponse,
  RunnerListResponse,
  StopWatchListResponse,
  TeamListResponse,
  TrackedTimeListResponse,
  UserResponse,
  UserListResponse,
  UserSettingsResponse,
  VariableListResponse,
  WorkflowJobsListResponse,
  WorkflowRunsListResponse,
  EmptyResponse,
  ErrorResponse,
  StringResponse,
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

export const userHandler = new Hono()
  .get(
    '/user',
    describeRoute({
      operationId: 'userGetCurrent',
      responses: { '200': UserResponse },
      summary: 'Get the authenticated user',
      tags: ['user'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/actions/jobs',
    describeRoute({
      operationId: 'getUserWorkflowJobs',
      responses: { '200': WorkflowJobsListResponse, default: ErrorResponse },
      summary: 'Get workflow jobs',
      tags: ['user'],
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
    '/user/actions/runners',
    describeRoute({
      operationId: 'getUserRunners',
      responses: { '200': RunnerListResponse, default: ErrorResponse },
      summary: 'Get user-level runners',
      tags: ['user'],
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
    '/user/actions/runners/registration-token',
    describeRoute({
      operationId: 'userCreateRunnerRegistrationToken',
      responses: { '200': RegistrationTokenResponse },
      summary: "Get a user's actions runner registration token",
      tags: ['user'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/actions/runners/:runner_id',
    describeRoute({
      operationId: 'getUserRunner',
      responses: { '200': RunnerResponse, default: ErrorResponse },
      summary: 'Get a user-level runner',
      tags: ['user'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ runner_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/actions/runners/:runner_id',
    describeRoute({
      operationId: 'deleteUserRunner',
      responses: { '204': { description: 'runner has been deleted' }, default: ErrorResponse },
      summary: 'Delete a user-level runner',
      tags: ['user'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ runner_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/actions/runners/:runner_id',
    describeRoute({
      operationId: 'updateUserRunner',
      responses: { '200': RunnerResponse, default: ErrorResponse },
      summary: 'Update a user-level runner',
      tags: ['user'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ runner_id: Type.String() }))),
    validator('json', toStandardSchemaV1(EditActionRunnerOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/actions/runs',
    describeRoute({
      operationId: 'getUserWorkflowRuns',
      responses: { '200': WorkflowRunsListResponse, default: ErrorResponse },
      summary: 'Get workflow runs',
      tags: ['user'],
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
  .put(
    '/user/actions/secrets/:secretname',
    describeRoute({
      operationId: 'updateUserSecret',
      responses: {
        '201': { description: 'response when creating a secret' },
        '204': { description: 'response when updating a secret' },
        default: ErrorResponse,
      },
      summary: 'Create or Update a secret value in a user scope',
      tags: ['user'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ secretname: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateOrUpdateSecretOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/actions/secrets/:secretname',
    describeRoute({
      operationId: 'deleteUserSecret',
      responses: {
        '204': { description: 'delete one secret of the user' },
        default: ErrorResponse,
      },
      summary: 'Delete a secret in a user scope',
      tags: ['user'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ secretname: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/actions/variables',
    describeRoute({
      operationId: 'getUserVariablesList',
      responses: { '200': VariableListResponse, default: ErrorResponse },
      summary: 'Get the user-level list of variables which is created by current doer',
      tags: ['user'],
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
    '/user/actions/variables/:variablename',
    describeRoute({
      operationId: 'getUserVariable',
      responses: { '200': ActionVariableResponse, default: ErrorResponse },
      summary: 'Get a user-level variable which is created by current doer',
      tags: ['user'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ variablename: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/actions/variables/:variablename',
    describeRoute({
      operationId: 'updateUserVariable',
      responses: {
        '201': { description: 'response when updating a variable' },
        '204': { description: 'response when updating a variable' },
        default: ErrorResponse,
      },
      summary: 'Update a user-level variable which is created by current doer',
      tags: ['user'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ variablename: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateVariableOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/actions/variables/:variablename',
    describeRoute({
      operationId: 'createUserVariable',
      responses: {
        '201': { description: 'successfully created the user-level variable' },
        default: ErrorResponse,
      },
      summary: 'Create a user-level variable',
      tags: ['user'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ variablename: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateVariableOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/actions/variables/:variablename',
    describeRoute({
      operationId: 'deleteUserVariable',
      responses: {
        '201': { description: 'response when deleting a variable' },
        '204': { description: 'response when deleting a variable' },
        default: ErrorResponse,
      },
      summary: 'Delete a user-level variable which is created by current doer',
      tags: ['user'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ variablename: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/applications/oauth2',
    describeRoute({
      operationId: 'userGetOauth2Application',
      responses: { '200': OAuth2ApplicationListResponse },
      summary: "List the authenticated user's oauth2 applications",
      tags: ['user'],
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
    '/user/applications/oauth2',
    describeRoute({
      operationId: 'userCreateOAuth2Application',
      responses: { '201': OAuth2ApplicationResponse, default: ErrorResponse },
      summary: 'creates a new OAuth2 application',
      tags: ['user'],
    }),
    validator('json', toStandardSchemaV1(CreateOAuth2ApplicationOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/applications/oauth2/:id',
    describeRoute({
      operationId: 'userGetOAuth2Application',
      responses: { '200': OAuth2ApplicationResponse, default: ErrorResponse },
      summary: 'get an OAuth2 Application',
      tags: ['user'],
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
    '/user/applications/oauth2/:id',
    describeRoute({
      operationId: 'userDeleteOAuth2Application',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'delete an OAuth2 Application',
      tags: ['user'],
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
    '/user/applications/oauth2/:id',
    describeRoute({
      operationId: 'userUpdateOAuth2Application',
      responses: { '200': OAuth2ApplicationResponse, default: ErrorResponse },
      summary: 'update an OAuth2 Application, this includes regenerating the client secret',
      tags: ['user'],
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
    validator('json', toStandardSchemaV1(CreateOAuth2ApplicationOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/avatar',
    describeRoute({
      operationId: 'userUpdateAvatar',
      responses: { '204': EmptyResponse },
      summary: 'Update Avatar',
      tags: ['user'],
    }),
    validator('json', toStandardSchemaV1(UpdateUserAvatarOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/avatar',
    describeRoute({
      operationId: 'userDeleteAvatar',
      responses: { '204': EmptyResponse },
      summary: 'Delete Avatar',
      tags: ['user'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/blocks',
    describeRoute({
      operationId: 'userListBlocks',
      responses: { '200': UserListResponse },
      summary: 'List users blocked by the authenticated user',
      tags: ['user'],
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
    '/user/blocks/:username',
    describeRoute({
      operationId: 'userCheckUserBlock',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Check if a user is blocked by the authenticated user',
      tags: ['user'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/blocks/:username',
    describeRoute({
      operationId: 'userBlockUser',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Block a user',
      tags: ['user'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ note: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/blocks/:username',
    describeRoute({
      operationId: 'userUnblockUser',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Unblock a user',
      tags: ['user'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/emails',
    describeRoute({
      operationId: 'userListEmails',
      responses: { '200': EmailListResponse },
      summary: "List the authenticated user's email addresses",
      tags: ['user'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/emails',
    describeRoute({
      operationId: 'userAddEmail',
      responses: { '201': EmailListResponse, default: ErrorResponse },
      summary: 'Add email addresses',
      tags: ['user'],
    }),
    validator('json', toStandardSchemaV1(CreateEmailOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/emails',
    describeRoute({
      operationId: 'userDeleteEmail',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete email addresses',
      tags: ['user'],
    }),
    validator('json', toStandardSchemaV1(DeleteEmailOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/followers',
    describeRoute({
      operationId: 'userCurrentListFollowers',
      responses: { '200': UserListResponse },
      summary: "List the authenticated user's followers",
      tags: ['user'],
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
    '/user/following',
    describeRoute({
      operationId: 'userCurrentListFollowing',
      responses: { '200': UserListResponse },
      summary: 'List the users that the authenticated user is following',
      tags: ['user'],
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
    '/user/following/:username',
    describeRoute({
      operationId: 'userCurrentCheckFollowing',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Check whether a user is followed by the authenticated user',
      tags: ['user'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/following/:username',
    describeRoute({
      operationId: 'userCurrentPutFollow',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Follow a user',
      tags: ['user'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/following/:username',
    describeRoute({
      operationId: 'userCurrentDeleteFollow',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Unfollow a user',
      tags: ['user'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/gpg_key_token',
    describeRoute({
      operationId: 'getVerificationToken',
      responses: { '200': StringResponse, default: ErrorResponse },
      summary: 'Get a Token to verify',
      tags: ['user'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/gpg_key_verify',
    describeRoute({
      operationId: 'userVerifyGPGKey',
      responses: { '201': GPGKeyResponse, default: ErrorResponse },
      summary: 'Verify a GPG key',
      tags: ['user'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/gpg_keys',
    describeRoute({
      operationId: 'userCurrentListGPGKeys',
      responses: { '200': GPGKeyListResponse, default: ErrorResponse },
      summary: "List the authenticated user's GPG keys",
      tags: ['user'],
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
    '/user/gpg_keys',
    describeRoute({
      operationId: 'userCurrentPostGPGKey',
      responses: { '201': GPGKeyResponse, default: ErrorResponse },
      summary: 'Create a GPG key',
      tags: ['user'],
    }),
    validator('json', toStandardSchemaV1(CreateGPGKeyOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/gpg_keys/:id',
    describeRoute({
      operationId: 'userCurrentGetGPGKey',
      responses: { '200': GPGKeyResponse, default: ErrorResponse },
      summary: 'Get a GPG key',
      tags: ['user'],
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
    '/user/gpg_keys/:id',
    describeRoute({
      operationId: 'userCurrentDeleteGPGKey',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Remove a GPG key',
      tags: ['user'],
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
  .get(
    '/user/hooks',
    describeRoute({
      operationId: 'userListHooks',
      responses: { '200': HookListResponse },
      summary: "List the authenticated user's webhooks",
      tags: ['user'],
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
    '/user/hooks',
    describeRoute({
      operationId: 'userCreateHook',
      responses: { '201': HookResponse },
      summary: 'Create a hook',
      tags: ['user'],
    }),
    validator('json', toStandardSchemaV1(CreateHookOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/hooks/:id',
    describeRoute({
      operationId: 'userGetHook',
      responses: { '200': HookResponse },
      summary: 'Get a hook',
      tags: ['user'],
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
    '/user/hooks/:id',
    describeRoute({
      operationId: 'userDeleteHook',
      responses: { '204': EmptyResponse },
      summary: 'Delete a hook',
      tags: ['user'],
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
    '/user/hooks/:id',
    describeRoute({
      operationId: 'userEditHook',
      responses: { '200': HookResponse },
      summary: 'Update a hook',
      tags: ['user'],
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
    '/user/keys',
    describeRoute({
      operationId: 'userCurrentListKeys',
      responses: { '200': PublicKeyListResponse, default: ErrorResponse },
      summary: "List the authenticated user's public keys",
      tags: ['user'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fingerprint: Type.Optional(Type.String()),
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
    '/user/keys',
    describeRoute({
      operationId: 'userCurrentPostKey',
      responses: { '201': PublicKeyResponse, default: ErrorResponse },
      summary: 'Create a public key',
      tags: ['user'],
    }),
    validator('json', toStandardSchemaV1(CreateKeyOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/keys/:id',
    describeRoute({
      operationId: 'userCurrentGetKey',
      responses: { '200': PublicKeyResponse, default: ErrorResponse },
      summary: 'Get a public key',
      tags: ['user'],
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
    '/user/keys/:id',
    describeRoute({
      operationId: 'userCurrentDeleteKey',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a public key',
      tags: ['user'],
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
  .get(
    '/user/orgs',
    describeRoute({
      operationId: 'orgListCurrentUserOrgs',
      responses: { '200': OrganizationListResponse, default: ErrorResponse },
      summary: "List the current user's organizations",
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
  .get(
    '/user/projects',
    describeRoute({
      operationId: 'userCurrentListProjects',
      responses: { '200': ProjectListResponse },
      summary: 'List your projects',
      tags: ['user'],
    }),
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
    '/user/projects',
    describeRoute({
      operationId: 'userCurrentCreateProject',
      responses: { '201': ProjectResponse, default: ErrorResponse },
      summary: 'Create a project owned by the authenticated user',
      tags: ['user'],
    }),
    validator('json', toStandardSchemaV1(CreateProjectOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/projects/:id',
    describeRoute({
      operationId: 'userCurrentGetProject',
      responses: { '200': ProjectResponse, default: ErrorResponse },
      summary: 'Get a project',
      tags: ['user'],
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
    '/user/projects/:id',
    describeRoute({
      operationId: 'userCurrentDeleteProject',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a project',
      tags: ['user'],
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
    '/user/projects/:id',
    describeRoute({
      operationId: 'userCurrentEditProject',
      responses: { '200': ProjectResponse, default: ErrorResponse },
      summary: 'Edit a project',
      tags: ['user'],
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
    validator('json', toStandardSchemaV1(EditProjectOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/projects/:id/columns',
    describeRoute({
      operationId: 'userCurrentListProjectColumns',
      responses: { '200': ProjectColumnListResponse, default: ErrorResponse },
      summary: "List a project's columns",
      tags: ['user'],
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
    '/user/projects/:id/columns',
    describeRoute({
      operationId: 'userCurrentCreateProjectColumn',
      responses: { '201': ProjectColumnResponse, default: ErrorResponse },
      summary: 'Create a column in a project',
      tags: ['user'],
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
    validator('json', toStandardSchemaV1(CreateProjectColumnOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/projects/:id/columns/move',
    describeRoute({
      description:
        'Reorders every column of the project at once. The body lists all column IDs in their new order.',
      operationId: 'userCurrentMoveProjectColumns',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: "Reorder a project's columns",
      tags: ['user'],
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
    validator('json', toStandardSchemaV1(MoveProjectColumnsOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/projects/:id/columns/:column_id',
    describeRoute({
      operationId: 'userCurrentGetProjectColumn',
      responses: { '200': ProjectColumnResponse, default: ErrorResponse },
      summary: 'Get a project column',
      tags: ['user'],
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
    '/user/projects/:id/columns/:column_id',
    describeRoute({
      description:
        'The default column cannot be deleted while it is still the column new issues land in.',
      operationId: 'userCurrentDeleteProjectColumn',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a project column',
      tags: ['user'],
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
    '/user/projects/:id/columns/:column_id',
    describeRoute({
      operationId: 'userCurrentEditProjectColumn',
      responses: { '200': ProjectColumnResponse, default: ErrorResponse },
      summary: 'Edit a project column',
      tags: ['user'],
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
    '/user/projects/:id/columns/:column_id/default',
    describeRoute({
      description: 'The default column is where newly assigned issues land.',
      operationId: 'userCurrentSetDefaultProjectColumn',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: "Set a project's default column",
      tags: ['user'],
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
    '/user/projects/:id/columns/:column_id/issues',
    describeRoute({
      operationId: 'userCurrentListProjectColumnIssues',
      responses: { '200': IssueListResponse, default: ErrorResponse },
      summary: 'List the issues in a project column',
      tags: ['user'],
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
    '/user/projects/:id/columns/:column_id/issues/:issue_id',
    describeRoute({
      description:
        'Assigns the issue to the project if it is not a member yet, then places it in the column.',
      operationId: 'userCurrentAddIssueToProjectColumn',
      responses: { '201': EmptyResponse, default: ErrorResponse },
      summary: 'Add an issue to a project column',
      tags: ['user'],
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
    '/user/projects/:id/columns/:column_id/issues/:issue_id',
    describeRoute({
      operationId: 'userCurrentRemoveIssueFromProjectColumn',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Remove an issue from a project column',
      tags: ['user'],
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
    '/user/projects/:id/issues/:issue_id/move',
    describeRoute({
      operationId: 'userCurrentMoveProjectIssue',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: "Move an issue between a project's columns",
      tags: ['user'],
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
    '/user/projects/:id/workflows',
    describeRoute({
      operationId: 'userCurrentListProjectWorkflows',
      responses: { '200': ProjectWorkflowListResponse, default: ErrorResponse },
      summary: "List a project's workflows",
      tags: ['user'],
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
    '/user/projects/:id/workflows',
    describeRoute({
      operationId: 'userCurrentCreateProjectWorkflow',
      responses: { '201': ProjectWorkflowResponse, default: ErrorResponse },
      summary: 'Create a project workflow',
      tags: ['user'],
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
    validator('json', toStandardSchemaV1(CreateProjectWorkflowOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/projects/:id/workflows/:workflow_id',
    describeRoute({
      operationId: 'userCurrentGetProjectWorkflow',
      responses: { '200': ProjectWorkflowResponse, default: ErrorResponse },
      summary: 'Get a project workflow',
      tags: ['user'],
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
    '/user/projects/:id/workflows/:workflow_id',
    describeRoute({
      operationId: 'userCurrentDeleteProjectWorkflow',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Delete a project workflow',
      tags: ['user'],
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
    '/user/projects/:id/workflows/:workflow_id',
    describeRoute({
      operationId: 'userCurrentEditProjectWorkflow',
      responses: { '200': ProjectWorkflowResponse, default: ErrorResponse },
      summary: 'Edit a project workflow',
      tags: ['user'],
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
    '/user/repos',
    describeRoute({
      operationId: 'userCurrentListRepos',
      responses: { '200': RepositoryListResponse },
      summary: 'List the repos that the authenticated user owns',
      tags: ['user'],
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
    '/user/repos',
    describeRoute({
      operationId: 'createCurrentUserRepo',
      responses: { '201': RepositoryResponse, default: ErrorResponse },
      summary: 'Create a repository',
      tags: ['user'],
    }),
    validator('json', toStandardSchemaV1(CreateRepoOptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/settings',
    describeRoute({
      operationId: 'getUserSettings',
      responses: { '200': UserSettingsResponse },
      summary: 'Get user settings',
      tags: ['user'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/settings',
    describeRoute({
      operationId: 'updateUserSettings',
      responses: { '200': UserSettingsResponse, default: ErrorResponse },
      summary: 'Update user settings',
      tags: ['user'],
    }),
    validator('json', toStandardSchemaV1(UserSettingsOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/starred',
    describeRoute({
      operationId: 'userCurrentListStarred',
      responses: { '200': RepositoryListResponse, default: ErrorResponse },
      summary: 'The repos that the authenticated user has starred',
      tags: ['user'],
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
    '/user/starred/:owner/:repo',
    describeRoute({
      operationId: 'userCurrentCheckStarring',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Whether the authenticated is starring the repo',
      tags: ['user'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ owner: Type.String(), repo: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/starred/:owner/:repo',
    describeRoute({
      operationId: 'userCurrentPutStar',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Star the given repo',
      tags: ['user'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ owner: Type.String(), repo: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/starred/:owner/:repo',
    describeRoute({
      operationId: 'userCurrentDeleteStar',
      responses: { '204': EmptyResponse, default: ErrorResponse },
      summary: 'Unstar the given repo',
      tags: ['user'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ owner: Type.String(), repo: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/stopwatches',
    describeRoute({
      operationId: 'userGetStopWatches',
      responses: { '200': StopWatchListResponse },
      summary: 'Get list of all existing stopwatches',
      tags: ['user'],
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
    '/user/subscriptions',
    describeRoute({
      operationId: 'userCurrentListSubscriptions',
      responses: { '200': RepositoryListResponse },
      summary: 'List repositories watched by the authenticated user',
      tags: ['user'],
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
    '/user/teams',
    describeRoute({
      operationId: 'userListTeams',
      responses: { '200': TeamListResponse },
      summary: 'List all the teams a user belongs to',
      tags: ['user'],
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
    '/user/times',
    describeRoute({
      operationId: 'userCurrentTrackedTimes',
      responses: { '200': TrackedTimeListResponse },
      summary: "List the current user's tracked times",
      tags: ['user'],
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
          since: Type.Optional(Type.String({ format: 'date-time' })),
          before: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
