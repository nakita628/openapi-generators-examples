import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AboutSchema,
  AcceptInvitationReadSchema,
  AccessTokenReadSchema,
  AccessTokenWriteRequestSchema,
  AnnotationFileRequestSchema,
  AnnotationGuideReadSchema,
  AnnotationGuideWriteRequestSchema,
  AssetReadSchema,
  ClientEventsSchema,
  ClientEventsRequestSchema,
  CloudStorageContentSchema,
  CloudStorageReadSchema,
  CloudStorageWriteRequestSchema,
  CommentReadSchema,
  CommentWriteRequestSchema,
  ConsensusMergeCreateRequestSchema,
  ConsensusSettingsSchema,
  DataMetaReadSchema,
  DataRequestSchema,
  DataResponseSchema,
  DatasetFileRequestSchema,
  DatasetFormatsSchema,
  EventsSchema,
  FileInfoSchema,
  FrameSelectionMethodSchema,
  FunctionCallSchema,
  FunctionCallRequestSchema,
  InvitationReadSchema,
  InvitationWriteRequestSchema,
  IssueReadSchema,
  IssueWriteRequestSchema,
  JobReadSchema,
  JobValidationLayoutReadSchema,
  JobWriteRequestSchema,
  LabelSchema,
  LabeledDataSchema,
  LabeledDataRequestSchema,
  LoginSerializerExRequestSchema,
  MembershipReadSchema,
  MetaUserSchema,
  OnlineFunctionCallRequestSchema,
  OrganizationReadSchema,
  OrganizationWriteRequestSchema,
  PaginatedAccessTokenReadListSchema,
  PaginatedAnnotationConflictListSchema,
  PaginatedCloudStorageReadListSchema,
  PaginatedCommentReadListSchema,
  PaginatedConsensusSettingsListSchema,
  PaginatedInvitationReadListSchema,
  PaginatedIssueReadListSchema,
  PaginatedJobReadListSchema,
  PaginatedLabelListSchema,
  PaginatedMembershipReadListSchema,
  PaginatedMetaUserListSchema,
  PaginatedOrganizationReadListSchema,
  PaginatedProjectReadListSchema,
  PaginatedQualityReportListSchema,
  PaginatedQualityRequirementListItemListSchema,
  PaginatedQualitySettingsListSchema,
  PaginatedRequestListSchema,
  PaginatedTaskReadListSchema,
  PaginatedUserGrowthDataListSchema,
  PaginatedWebhookDeliveryReadListSchema,
  PaginatedWebhookReadListSchema,
  PasswordChangeRequestSchema,
  PasswordResetConfirmRequestSchema,
  PasswordResetSerializerExRequestSchema,
  PatchedAccessTokenWriteRequestSchema,
  PatchedAnnotationGuideWriteRequestSchema,
  PatchedCloudStorageWriteRequestSchema,
  PatchedCommentWriteRequestSchema,
  PatchedConsensusSettingsRequestSchema,
  PatchedDataMetaWriteRequestSchema,
  PatchedIssueWriteRequestSchema,
  PatchedJobDataMetaWriteRequestSchema,
  PatchedJobValidationLayoutWriteRequestSchema,
  PatchedJobWriteRequestSchema,
  PatchedLabelRequestSchema,
  PatchedLabeledDataRequestSchema,
  PatchedMembershipWriteRequestSchema,
  PatchedOrganizationWriteRequestSchema,
  PatchedProjectWriteRequestSchema,
  PatchedQualityRequirementRequestSchema,
  PatchedQualitySettingsRequestSchema,
  PatchedTaskValidationLayoutWriteRequestSchema,
  PatchedTaskWriteRequestSchema,
  PatchedUserGrowthDataRequestSchema,
  PatchedUserRequestSchema,
  PatchedWebhookWriteRequestSchema,
  PluginsSchema,
  ProjectFileRequestSchema,
  ProjectReadSchema,
  ProjectWriteRequestSchema,
  QualityReportSchema,
  QualityReportConfusionMatrixSchema,
  QualityReportCreateRequestSchema,
  QualityRequirementSchema,
  QualityRequirementBulkCreateRequestSchema,
  QualityRequirementRequestSchema,
  QualitySettingsSchema,
  QualitySettingsRequestSchema,
  RegisterSerializerExSchema,
  RegisterSerializerExRequestSchema,
  RequestSchema,
  RestAuthDetailSchema,
  RqIdSchema,
  RqStatusSchema,
  ShapeTypeSchema,
  SortingMethodSchema,
  StorageMethodSchema,
  TaskFileRequestSchema,
  TaskReadSchema,
  TaskValidationLayoutReadSchema,
  TaskWriteRequestSchema,
  TokenSchema,
  UserGrowthDataSchema,
  ValidationModeSchema,
  WebhookDeliveryReadSchema,
  WebhookReadSchema,
  WebhookWriteRequestSchema,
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

export const apiHandler = new Hono()
  .post(
    '/api/assets',
    describeRoute({
      operationId: 'assets_create',
      summary: 'Create an asset',
      tags: ['assets'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(AssetReadSchema)) },
          },
          description: '',
        },
      },
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          guide_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          file: Type.String({ writeOnly: true }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/assets/:uuid',
    describeRoute({
      operationId: 'assets_retrieve',
      summary: 'Get an asset',
      tags: ['assets'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '200': { description: 'Asset file' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/assets/:uuid',
    describeRoute({
      operationId: 'assets_destroy',
      summary: 'Delete an asset',
      tags: ['assets'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'The asset has been deleted' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/auth/access_tokens',
    describeRoute({
      operationId: 'auth_list_access_tokens',
      summary: 'List tokens',
      tags: ['auth'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(PaginatedAccessTokenReadListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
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
          page_size: Type.Optional(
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
          read_only: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          search: Type.Optional(Type.String()),
          sort: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/auth/access_tokens',
    describeRoute({
      operationId: 'auth_create_access_tokens',
      summary: 'Create a token',
      tags: ['auth'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(AccessTokenReadSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator('json', toStandardSchemaV1(AccessTokenWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/auth/access_tokens/:id',
    describeRoute({
      operationId: 'auth_retrieve_access_tokens',
      summary: 'Get token details',
      tags: ['auth'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(AccessTokenReadSchema)),
            },
          },
          description: '',
        },
      },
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
    '/api/auth/access_tokens/:id',
    describeRoute({
      operationId: 'auth_destroy_access_tokens',
      summary: 'Revoke token',
      tags: ['auth'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'The token was successfully revoked' } },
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
    '/api/auth/access_tokens/:id',
    describeRoute({
      operationId: 'auth_partial_update_access_tokens',
      summary: 'Update a token',
      tags: ['auth'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(AccessTokenReadSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', toStandardSchemaV1(PatchedAccessTokenWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/auth/access_tokens/self',
    describeRoute({
      operationId: 'auth_retrieve_access_tokens_self',
      description:
        'Get details of the token used for the current request.\nThis endpoint is only allowed if the request is performed using an access token.\n',
      summary: 'Get current token details',
      tags: ['auth'],
      security: [{ accessTokenAuth: [] }],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(AccessTokenReadSchema)),
            },
          },
          description: '',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/auth/login',
    describeRoute({
      operationId: 'auth_create_login',
      description:
        "Check the credentials and return the REST Token\nif the credentials are valid and authenticated.\nIf email verification is enabled and the user has the unverified email,\nan email with a confirmation link will be sent.\nCalls Django Auth login method to register User ID\nin Django session framework.\n\nAccept the following POST parameters: username, email, password\nReturn the REST Framework Token Object's key.",
      tags: ['auth'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
        {},
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(TokenSchema)) },
          },
          description: '',
        },
      },
    }),
    validator('json', toStandardSchemaV1(LoginSerializerExRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/auth/logout',
    describeRoute({
      operationId: 'auth_create_logout',
      description:
        'Calls Django logout method and delete the Token object\nassigned to the current User object.\n\nAccepts/Returns nothing.',
      tags: ['auth'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
        {},
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(RestAuthDetailSchema)),
            },
          },
          description: '',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/auth/password/change',
    describeRoute({
      operationId: 'auth_create_password_change',
      description:
        'Calls Django Auth SetPasswordForm save method.\n\nAccepts the following POST parameters: new_password1, new_password2\nReturns the success/fail message.',
      tags: ['auth'],
      security: [
        { tokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(RestAuthDetailSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator('json', toStandardSchemaV1(PasswordChangeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/auth/password/reset',
    describeRoute({
      operationId: 'auth_create_password_reset',
      description:
        'Calls Django Auth PasswordResetForm save method.\n\nAccepts the following POST parameters: email\nReturns the success/fail message.',
      tags: ['auth'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
        {},
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(RestAuthDetailSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator('json', toStandardSchemaV1(PasswordResetSerializerExRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/auth/password/reset/confirm',
    describeRoute({
      operationId: 'auth_create_password_reset_confirm',
      description:
        "Password reset e-mail link is confirmed, therefore\nthis resets the user's password.\n\nAccepts the following POST parameters: token, uid,\n    new_password1, new_password2\nReturns the success/fail message.",
      tags: ['auth'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
        {},
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(RestAuthDetailSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator('json', toStandardSchemaV1(PasswordResetConfirmRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/auth/register',
    describeRoute({
      operationId: 'auth_create_register',
      description:
        'Registers a new user.\n\nAccepts the following POST parameters: username, email, password1, password2.',
      tags: ['auth'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
        {},
      ],
      responses: {
        '201': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(RegisterSerializerExSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator('json', toStandardSchemaV1(RegisterSerializerExRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/auth/rules',
    describeRoute({
      operationId: 'auth_retrieve_rules',
      tags: ['auth'],
      security: [{}],
      responses: { '200': { description: 'No response body' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cloudstorages',
    describeRoute({
      operationId: 'cloudstorages_list',
      summary: 'List cloud storages',
      tags: ['cloudstorages'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(PaginatedCloudStorageReadListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          credentials_type: Type.Optional(
            Type.Union([
              Type.Literal('KEY_SECRET_KEY_PAIR'),
              Type.Literal('ACCOUNT_NAME_TOKEN_PAIR'),
              Type.Literal('KEY_FILE_PATH'),
              Type.Literal('ANONYMOUS_ACCESS'),
              Type.Literal('CONNECTION_STRING'),
            ]),
          ),
          filter: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          org: Type.Optional(Type.String()),
          org_id: Type.Optional(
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
          owner: Type.Optional(Type.String()),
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
          page_size: Type.Optional(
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
          provider_type: Type.Optional(
            Type.Union([
              Type.Literal('AWS_S3_BUCKET'),
              Type.Literal('AZURE_CONTAINER'),
              Type.Literal('GOOGLE_CLOUD_STORAGE'),
            ]),
          ),
          resource: Type.Optional(Type.String()),
          search: Type.Optional(Type.String()),
          sort: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-organization': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cloudstorages',
    describeRoute({
      operationId: 'cloudstorages_create',
      summary: 'Create a cloud storage',
      tags: ['cloudstorages'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(CloudStorageReadSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          org: Type.Optional(Type.String()),
          org_id: Type.Optional(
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-organization': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(CloudStorageWriteRequestSchema)),
    validator('form', toStandardSchemaV1(CloudStorageWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cloudstorages/:id',
    describeRoute({
      operationId: 'cloudstorages_retrieve',
      summary: 'Get cloud storage details',
      tags: ['cloudstorages'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(CloudStorageReadSchema)),
            },
          },
          description: '',
        },
      },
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
    '/api/cloudstorages/:id',
    describeRoute({
      operationId: 'cloudstorages_destroy',
      summary: 'Delete a cloud storage',
      tags: ['cloudstorages'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'The cloud storage has been removed' } },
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
    '/api/cloudstorages/:id',
    describeRoute({
      operationId: 'cloudstorages_partial_update',
      summary: 'Update a cloud storage',
      tags: ['cloudstorages'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(CloudStorageReadSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', toStandardSchemaV1(PatchedCloudStorageWriteRequestSchema)),
    validator('form', toStandardSchemaV1(PatchedCloudStorageWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cloudstorages/:id/actions',
    describeRoute({
      operationId: 'cloudstorages_retrieve_actions',
      description:
        "Method return allowed actions for cloud storage. It's required for reading/writing",
      summary: 'Get allowed actions for a cloud storage',
      tags: ['cloudstorages'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'Cloud Storage actions (GET | PUT | DELETE)',
        },
      },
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
    '/api/cloudstorages/:id/content-v2',
    describeRoute({
      operationId: 'cloudstorages_retrieve_content_v2',
      summary: 'Get cloud storage content',
      tags: ['cloudstorages'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(CloudStorageContentSchema)),
            },
          },
          description: 'A manifest content',
        },
      },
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
          manifest_path: Type.Optional(Type.String()),
          next_token: Type.Optional(Type.String()),
          page_size: Type.Optional(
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
          prefix: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cloudstorages/:id/preview',
    describeRoute({
      operationId: 'cloudstorages_retrieve_preview',
      summary: 'Get a preview image for a cloud storage',
      tags: ['cloudstorages'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': { description: 'Cloud Storage preview' },
        '400': { description: 'Failed to get cloud storage preview' },
        '404': { description: 'Cloud Storage preview not found' },
      },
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
    '/api/cloudstorages/:id/status',
    describeRoute({
      operationId: 'cloudstorages_retrieve_status',
      summary: 'Get the status of a cloud storage',
      tags: ['cloudstorages'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Literal('AVAILABLE'),
                    Type.Literal('NOT_FOUND'),
                    Type.Literal('FORBIDDEN'),
                  ]),
                ),
              ),
            },
          },
          description: 'Cloud Storage Status',
        },
      },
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
    '/api/comments',
    describeRoute({
      operationId: 'comments_list',
      summary: 'List comments',
      tags: ['comments'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(PaginatedCommentReadListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.String()),
          frame_id: Type.Optional(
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
          issue_id: Type.Optional(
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
          job_id: Type.Optional(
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
          org: Type.Optional(Type.String()),
          org_id: Type.Optional(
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
          owner: Type.Optional(Type.String()),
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
          page_size: Type.Optional(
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
          search: Type.Optional(Type.String()),
          sort: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-organization': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/comments',
    describeRoute({
      operationId: 'comments_create',
      summary: 'Create a comment',
      tags: ['comments'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(CommentReadSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          org: Type.Optional(Type.String()),
          org_id: Type.Optional(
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-organization': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(CommentWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/comments/:id',
    describeRoute({
      operationId: 'comments_retrieve',
      summary: 'Get comment details',
      tags: ['comments'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(CommentReadSchema)),
            },
          },
          description: '',
        },
      },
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
    '/api/comments/:id',
    describeRoute({
      operationId: 'comments_destroy',
      summary: 'Delete a comment',
      tags: ['comments'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'The comment has been deleted' } },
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
    '/api/comments/:id',
    describeRoute({
      operationId: 'comments_partial_update',
      summary: 'Update a comment',
      tags: ['comments'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(CommentReadSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', toStandardSchemaV1(PatchedCommentWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/consensus/merges',
    describeRoute({
      operationId: 'consensus_create_merge',
      summary: 'Create a consensus merge',
      tags: ['consensus'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '202': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(RqIdSchema)) },
          },
          description:
            'A consensus merge request has been enqueued, the request id is returned.\nThe request status can be checked by using common requests API: GET /api/requests/<rq_id>\n',
        },
        '400': { description: 'Invalid or failed request, check the response data for details' },
      },
    }),
    validator('json', toStandardSchemaV1(ConsensusMergeCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/consensus/settings',
    describeRoute({
      operationId: 'consensus_list_settings',
      summary: 'List consensus settings instances',
      tags: ['consensus'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(PaginatedConsensusSettingsListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.String()),
          org: Type.Optional(Type.String()),
          org_id: Type.Optional(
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
          page_size: Type.Optional(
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
          task_id: Type.Optional(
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-organization': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/consensus/settings/:id',
    describeRoute({
      operationId: 'consensus_retrieve_settings',
      summary: 'Get consensus settings instance details',
      tags: ['consensus'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(ConsensusSettingsSchema)),
            },
          },
          description: '',
        },
      },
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
    '/api/consensus/settings/:id',
    describeRoute({
      operationId: 'consensus_partial_update_settings',
      summary: 'Update a consensus settings instance',
      tags: ['consensus'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(ConsensusSettingsSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', toStandardSchemaV1(PatchedConsensusSettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/events',
    describeRoute({
      operationId: 'events_list',
      description: 'The log is returned in the CSV format.',
      summary: 'Get an event log',
      tags: ['events'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      deprecated: true,
      responses: {
        '200': { description: 'Download of file started' },
        '201': { description: 'CSV log file is ready for downloading' },
        '202': { description: 'Creating a CSV log file has been started' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          action: Type.Optional(Type.Literal('download')),
          filename: Type.Optional(Type.String()),
          from: Type.Optional(Type.String({ format: 'date-time' })),
          job_id: Type.Optional(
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
          org_id: Type.Optional(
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
          project_id: Type.Optional(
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
          query_id: Type.Optional(Type.String()),
          task_id: Type.Optional(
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
          to: Type.Optional(Type.String({ format: 'date-time' })),
          user_id: Type.Optional(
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
    '/api/events',
    describeRoute({
      operationId: 'events_create',
      description: 'Sends logs to the Clickhouse if it is connected',
      summary: 'Log client events',
      tags: ['events'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(ClientEventsSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          org: Type.Optional(Type.String()),
          org_id: Type.Optional(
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-organization': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(ClientEventsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/events/export',
    describeRoute({
      operationId: 'events_create_export',
      summary: 'Initiate a process to export events',
      tags: ['events'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '202': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(RqIdSchema)) },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cloud_storage_id: Type.Optional(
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
          filename: Type.Optional(Type.String()),
          from: Type.Optional(Type.String({ format: 'date-time' })),
          job_id: Type.Optional(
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
          location: Type.Optional(
            Type.Union([Type.Literal('cloud_storage'), Type.Literal('local')]),
          ),
          org_id: Type.Optional(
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
          project_id: Type.Optional(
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
          task_id: Type.Optional(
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
          to: Type.Optional(Type.String({ format: 'date-time' })),
          user_id: Type.Optional(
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
    '/api/growth',
    describeRoute({
      operationId: 'growth_list',
      summary: 'List growth data',
      tags: ['growth'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(PaginatedUserGrowthDataListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.String()),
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
          page_size: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/growth/:id',
    describeRoute({
      operationId: 'growth_retrieve',
      summary: 'Get growth data',
      tags: ['growth'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(UserGrowthDataSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/growth/:id',
    describeRoute({
      operationId: 'growth_partial_update',
      summary: 'Update growth data',
      tags: ['growth'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(UserGrowthDataSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(PatchedUserGrowthDataRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/guides',
    describeRoute({
      operationId: 'guides_create',
      description:
        'The new guide will be bound either to a project or a task, depending on parameters.',
      summary: 'Create an annotation guide',
      tags: ['guides'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(AnnotationGuideReadSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator('json', toStandardSchemaV1(AnnotationGuideWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/guides/:id',
    describeRoute({
      operationId: 'guides_retrieve',
      summary: 'Get annotation guide details',
      tags: ['guides'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(AnnotationGuideReadSchema)),
            },
          },
          description: '',
        },
      },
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
    '/api/guides/:id',
    describeRoute({
      operationId: 'guides_destroy',
      description: 'This also deletes all assets attached to the guide.',
      summary: 'Delete an annotation guide',
      tags: ['guides'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'The annotation guide has been deleted' } },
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
    '/api/guides/:id',
    describeRoute({
      operationId: 'guides_partial_update',
      summary: 'Update an annotation guide',
      tags: ['guides'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(AnnotationGuideReadSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', toStandardSchemaV1(PatchedAnnotationGuideWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invitations',
    describeRoute({
      operationId: 'invitations_list',
      summary: 'List invitations',
      tags: ['invitations'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(PaginatedInvitationReadListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          accepted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          filter: Type.Optional(Type.String()),
          org: Type.Optional(Type.String()),
          org_id: Type.Optional(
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
          owner: Type.Optional(Type.String()),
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
          page_size: Type.Optional(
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
          search: Type.Optional(Type.String()),
          sort: Type.Optional(Type.String()),
          user_id: Type.Optional(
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-organization': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invitations',
    describeRoute({
      operationId: 'invitations_create',
      summary: 'Create an invitation',
      tags: ['invitations'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(InvitationReadSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          org: Type.Optional(Type.String()),
          org_id: Type.Optional(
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-organization': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(InvitationWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/invitations/:key',
    describeRoute({
      operationId: 'invitations_retrieve',
      summary: 'Get invitation details',
      tags: ['invitations'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(InvitationReadSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ key: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/invitations/:key',
    describeRoute({
      operationId: 'invitations_destroy',
      summary: 'Delete an invitation',
      tags: ['invitations'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'The invitation has been deleted' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ key: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invitations/:key/accept',
    describeRoute({
      operationId: 'invitations_accept',
      summary: 'Accept an invitation',
      tags: ['invitations'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(AcceptInvitationReadSchema)),
            },
          },
          description: 'The invitation is accepted',
        },
        '400': { description: 'The invitation is expired or already accepted' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ key: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invitations/:key/decline',
    describeRoute({
      operationId: 'invitations_decline',
      summary: 'Decline an invitation',
      tags: ['invitations'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '204': { description: 'The invitation has been declined' },
        '400': { description: 'The invitation is already accepted' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ key: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/invitations/:key/resend',
    describeRoute({
      operationId: 'invitations_resend',
      summary: 'Resend an invitation',
      tags: ['invitations'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '204': { description: 'Invitation has been sent' },
        '400': { description: 'The invitation is already accepted' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ key: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/issues',
    describeRoute({
      operationId: 'issues_list',
      summary: 'List issues',
      tags: ['issues'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(PaginatedIssueReadListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          assignee: Type.Optional(Type.String()),
          filter: Type.Optional(Type.String()),
          frame_id: Type.Optional(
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
          job_id: Type.Optional(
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
          org: Type.Optional(Type.String()),
          org_id: Type.Optional(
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
          owner: Type.Optional(Type.String()),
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
          page_size: Type.Optional(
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
          resolved: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          search: Type.Optional(Type.String()),
          sort: Type.Optional(Type.String()),
          task_id: Type.Optional(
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-organization': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/issues',
    describeRoute({
      operationId: 'issues_create',
      summary: 'Create an issue',
      tags: ['issues'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(IssueReadSchema)) },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          org: Type.Optional(Type.String()),
          org_id: Type.Optional(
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-organization': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(IssueWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/issues/:id',
    describeRoute({
      operationId: 'issues_retrieve',
      summary: 'Get issue details',
      tags: ['issues'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(IssueReadSchema)) },
          },
          description: '',
        },
      },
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
    '/api/issues/:id',
    describeRoute({
      operationId: 'issues_destroy',
      summary: 'Delete an issue',
      tags: ['issues'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'The issue has been deleted' } },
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
    '/api/issues/:id',
    describeRoute({
      operationId: 'issues_partial_update',
      summary: 'Update an issue',
      tags: ['issues'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(IssueReadSchema)) },
          },
          description: '',
        },
      },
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
    validator('json', toStandardSchemaV1(PatchedIssueWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs',
    describeRoute({
      operationId: 'jobs_list',
      summary: 'List jobs',
      tags: ['jobs'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(PaginatedJobReadListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          assignee: Type.Optional(Type.String()),
          dimension: Type.Optional(
            Type.Union([Type.Literal('1d'), Type.Literal('2d'), Type.Literal('3d')]),
          ),
          filter: Type.Optional(Type.String()),
          media_type: Type.Optional(
            Type.Union([Type.Literal('image'), Type.Literal('point_cloud'), Type.Literal('audio')]),
          ),
          mode: Type.Optional(
            Type.Union([Type.Literal('annotation'), Type.Literal('interpolation')]),
          ),
          org: Type.Optional(Type.String()),
          org_id: Type.Optional(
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
          page_size: Type.Optional(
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
          parent_job_id: Type.Optional(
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
          project_id: Type.Optional(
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
          project_name: Type.Optional(Type.String()),
          search: Type.Optional(Type.String()),
          sort: Type.Optional(Type.String()),
          stage: Type.Optional(
            Type.Union([
              Type.Literal('annotation'),
              Type.Literal('validation'),
              Type.Literal('acceptance'),
            ]),
          ),
          state: Type.Optional(
            Type.Union([
              Type.Literal('new'),
              Type.Literal('in progress'),
              Type.Literal('completed'),
              Type.Literal('rejected'),
            ]),
          ),
          task_id: Type.Optional(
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
          task_name: Type.Optional(Type.String()),
          type: Type.Optional(
            Type.Union([
              Type.Literal('annotation'),
              Type.Literal('ground_truth'),
              Type.Literal('replica'),
            ]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-organization': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs',
    describeRoute({
      operationId: 'jobs_create',
      summary: 'Create a job',
      tags: ['jobs'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(JobReadSchema)) },
          },
          description: '',
        },
      },
    }),
    validator('json', toStandardSchemaV1(JobWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:id',
    describeRoute({
      operationId: 'jobs_retrieve',
      summary: 'Get job details',
      tags: ['jobs'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(JobReadSchema)) },
          },
          description: '',
        },
      },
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
    '/api/jobs/:id',
    describeRoute({
      operationId: 'jobs_destroy',
      description:
        'Related annotations will be deleted as well.\n\nPlease note, that not every job can be removed. Currently,\nit is only available for Ground Truth and replica jobs.\n',
      summary: 'Delete a job',
      tags: ['jobs'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'The job has been deleted' } },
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
    '/api/jobs/:id',
    describeRoute({
      operationId: 'jobs_partial_update',
      summary: 'Update a job',
      tags: ['jobs'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(JobReadSchema)) },
          },
          description: '',
        },
      },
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
    validator('json', toStandardSchemaV1(PatchedJobWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:id/annotations/',
    describeRoute({
      operationId: 'jobs_retrieve_annotations',
      description:
        'Deprecation warning:\n\nUtilizing this endpoint to export job dataset in a specific format\nis no longer possible.\n\nConsider using new API:\n- `POST /api/jobs/<job_id>/dataset/export?save_images=True` to initiate export process\n- `GET /api/requests/<rq_id>` to check process status,\n    where `rq_id` is request id returned on initializing request\n- `GET result_url` to download a prepared file,\n    where `result_url` can be found in the response on checking status request\n',
      summary: 'Get job annotations',
      tags: ['jobs'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(LabeledDataSchema)),
            },
          },
          description: '',
        },
        '410': { description: 'API endpoint no longer handles dataset exporting process' },
      },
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
          action: Type.Optional(Type.String()),
          cloud_storage_id: Type.Optional(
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
          filename: Type.Optional(Type.String()),
          format: Type.Optional(Type.String()),
          location: Type.Optional(
            Type.Union([Type.Literal('cloud_storage'), Type.Literal('local')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/jobs/:id/annotations/',
    describeRoute({
      operationId: 'jobs_update_annotations',
      summary: 'Replace job annotations',
      tags: ['jobs'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '200': { description: 'Annotations have been replaced' } },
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
    validator('json', toStandardSchemaV1(LabeledDataRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          version: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                label_id: Codec(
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
                group: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                source: Type.Optional(Type.String({ minLength: 1, default: 'manual' })),
                frame: Codec(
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
                attributes: Type.Optional(
                  Type.Array(
                    Type.Object({
                      spec_id: Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      value: Type.String({ maxLength: 4096 }),
                    }),
                    { default: [] },
                  ),
                ),
              }),
              { default: [] },
            ),
          ),
          shapes: Type.Optional(
            Type.Array(
              Type.Object({
                type: ShapeTypeSchema,
                occluded: Type.Optional(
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
                outside: Type.Optional(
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
                z_order: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                rotation: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                            default: '0',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                      (value) => Number(value) <= 360,
                      () => 'must be <= 360',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                points: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                ),
                id: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                label_id: Codec(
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
                group: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                source: Type.Optional(Type.String({ minLength: 1, default: 'manual' })),
                frame: Codec(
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
                attributes: Type.Optional(
                  Type.Array(
                    Type.Object({
                      spec_id: Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      value: Type.String({ maxLength: 4096 }),
                    }),
                    { default: [] },
                  ),
                ),
                score: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                            default: '1',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                      (value) => Number(value) <= 1,
                      () => 'must be <= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                elements: Type.Optional(
                  Type.Array(
                    Type.Object({
                      type: ShapeTypeSchema,
                      occluded: Type.Optional(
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
                      outside: Type.Optional(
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
                      z_order: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      rotation: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.Refine(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  default: '0',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                              (value) => Number(value) >= 0,
                              () => 'must be >= 0',
                            ),
                            (value) => Number(value) <= 360,
                            () => 'must be <= 360',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      points: Type.Optional(
                        Type.Array(
                          Codec(
                            Type.Refine(
                              Type.String({
                                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                              }),
                              (value) => Number.isFinite(Number(value)),
                              () => 'must be a finite number',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                      ),
                      id: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          Type.Null(),
                        ]),
                      ),
                      label_id: Codec(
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
                      group: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.Refine(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                              (value) => Number(value) >= 0,
                              () => 'must be >= 0',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          Type.Null(),
                        ]),
                      ),
                      source: Type.Optional(Type.String({ minLength: 1, default: 'manual' })),
                      frame: Codec(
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
                      attributes: Type.Optional(
                        Type.Array(
                          Type.Object({
                            spec_id: Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            value: Type.String({ maxLength: 4096 }),
                          }),
                          { default: [] },
                        ),
                      ),
                      score: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.Refine(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  default: '1',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                              (value) => Number(value) >= 0,
                              () => 'must be >= 0',
                            ),
                            (value) => Number(value) <= 1,
                            () => 'must be <= 1',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                    }),
                  ),
                ),
              }),
              { default: [] },
            ),
          ),
          tracks: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                label_id: Codec(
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
                group: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                source: Type.Optional(Type.String({ minLength: 1, default: 'manual' })),
                frame: Codec(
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
                attributes: Type.Optional(
                  Type.Array(
                    Type.Object({
                      spec_id: Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      value: Type.String({ maxLength: 4096 }),
                    }),
                    { default: [] },
                  ),
                ),
                shapes: Type.Array(
                  Type.Object({
                    type: ShapeTypeSchema,
                    occluded: Type.Optional(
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
                    outside: Type.Optional(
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
                    z_order: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    rotation: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.Refine(
                              Type.String({
                                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                default: '0',
                              }),
                              (value) => Number.isFinite(Number(value)),
                              () => 'must be a finite number',
                            ),
                            (value) => Number(value) >= 0,
                            () => 'must be >= 0',
                          ),
                          (value) => Number(value) <= 360,
                          () => 'must be <= 360',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    points: Type.Optional(
                      Type.Array(
                        Codec(
                          Type.Refine(
                            Type.String({
                              pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                            }),
                            (value) => Number.isFinite(Number(value)),
                            () => 'must be a finite number',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                    ),
                    attributes: Type.Optional(
                      Type.Array(
                        Type.Object({
                          spec_id: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          value: Type.String({ maxLength: 4096 }),
                        }),
                        { default: [] },
                      ),
                    ),
                    id: Type.Optional(
                      Type.Union([
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        Type.Null(),
                      ]),
                    ),
                    frame: Codec(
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
                  }),
                ),
                elements: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          Type.Null(),
                        ]),
                      ),
                      label_id: Codec(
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
                      group: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.Refine(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                              (value) => Number(value) >= 0,
                              () => 'must be >= 0',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          Type.Null(),
                        ]),
                      ),
                      source: Type.Optional(Type.String({ minLength: 1, default: 'manual' })),
                      frame: Codec(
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
                      attributes: Type.Optional(
                        Type.Array(
                          Type.Object({
                            spec_id: Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            value: Type.String({ maxLength: 4096 }),
                          }),
                          { default: [] },
                        ),
                      ),
                      shapes: Type.Array(
                        Type.Object({
                          type: ShapeTypeSchema,
                          occluded: Type.Optional(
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
                          outside: Type.Optional(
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
                          z_order: Type.Optional(
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                          ),
                          rotation: Type.Optional(
                            Codec(
                              Type.Refine(
                                Type.Refine(
                                  Type.Refine(
                                    Type.String({
                                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                      default: '0',
                                    }),
                                    (value) => Number.isFinite(Number(value)),
                                    () => 'must be a finite number',
                                  ),
                                  (value) => Number(value) >= 0,
                                  () => 'must be >= 0',
                                ),
                                (value) => Number(value) <= 360,
                                () => 'must be <= 360',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                          ),
                          points: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                          ),
                          attributes: Type.Optional(
                            Type.Array(
                              Type.Object({
                                spec_id: Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                value: Type.String({ maxLength: 4096 }),
                              }),
                              { default: [] },
                            ),
                          ),
                          id: Type.Optional(
                            Type.Union([
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              Type.Null(),
                            ]),
                          ),
                          frame: Codec(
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
                        }),
                      ),
                    }),
                  ),
                ),
              }),
              { default: [] },
            ),
          ),
          intervals: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                label_id: Codec(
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
                group: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                source: Type.Optional(Type.String({ minLength: 1, default: 'manual' })),
                attributes: Type.Optional(
                  Type.Array(
                    Type.Object({
                      spec_id: Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      value: Type.String({ maxLength: 4096 }),
                    }),
                    { default: [] },
                  ),
                ),
                score: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                            default: '1',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                      (value) => Number(value) <= 1,
                      () => 'must be <= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                start: Codec(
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
                stop: Type.Union([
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
                  Type.Null(),
                ]),
              }),
              { default: [] },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:id/annotations/',
    describeRoute({
      operationId: 'jobs_create_annotations',
      description:
        '\nThe request POST /api/jobs/id/annotations initiates a background process to import annotations into a job.\nPlease, use the GET /api/requests/<rq_id> endpoint for checking status of the process.\nThe `rq_id` parameter can be found in the response on initiating request.\n',
      summary: 'Import annotations into a job',
      tags: ['jobs'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': { description: 'Uploading has finished' },
        '202': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(RqIdSchema)) },
          },
          description: 'Uploading has been started',
        },
        '405': { description: 'Format is not available' },
      },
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
          cloud_storage_id: Type.Optional(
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
          filename: Type.Optional(Type.String()),
          format: Type.Optional(Type.String()),
          import_mode: Type.Optional(
            Type.Union([Type.Literal('append'), Type.Literal('replace')], { default: 'replace' }),
          ),
          location: Type.Optional(
            Type.Union([Type.Literal('cloud_storage'), Type.Literal('local')]),
          ),
          use_default_location: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AnnotationFileRequestSchema)),
    validator('form', toStandardSchemaV1(AnnotationFileRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/jobs/:id/annotations/',
    describeRoute({
      operationId: 'jobs_destroy_annotations',
      summary: 'Delete job annotations',
      tags: ['jobs'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'The annotation has been deleted' } },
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
    '/api/jobs/:id/annotations/',
    describeRoute({
      operationId: 'jobs_partial_update_annotations',
      summary: 'Update job annotations',
      tags: ['jobs'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '200': { description: 'Annotations successfully uploaded' } },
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
          action: Type.Union([
            Type.Literal('create'),
            Type.Literal('delete'),
            Type.Literal('update'),
          ]),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PatchedLabeledDataRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          version: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                label_id: Codec(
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
                group: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                source: Type.Optional(Type.String({ minLength: 1, default: 'manual' })),
                frame: Codec(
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
                attributes: Type.Optional(
                  Type.Array(
                    Type.Object({
                      spec_id: Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      value: Type.String({ maxLength: 4096 }),
                    }),
                    { default: [] },
                  ),
                ),
              }),
              { default: [] },
            ),
          ),
          shapes: Type.Optional(
            Type.Array(
              Type.Object({
                type: ShapeTypeSchema,
                occluded: Type.Optional(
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
                outside: Type.Optional(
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
                z_order: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                rotation: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                            default: '0',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                      (value) => Number(value) <= 360,
                      () => 'must be <= 360',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                points: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                ),
                id: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                label_id: Codec(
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
                group: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                source: Type.Optional(Type.String({ minLength: 1, default: 'manual' })),
                frame: Codec(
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
                attributes: Type.Optional(
                  Type.Array(
                    Type.Object({
                      spec_id: Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      value: Type.String({ maxLength: 4096 }),
                    }),
                    { default: [] },
                  ),
                ),
                score: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                            default: '1',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                      (value) => Number(value) <= 1,
                      () => 'must be <= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                elements: Type.Optional(
                  Type.Array(
                    Type.Object({
                      type: ShapeTypeSchema,
                      occluded: Type.Optional(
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
                      outside: Type.Optional(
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
                      z_order: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      rotation: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.Refine(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  default: '0',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                              (value) => Number(value) >= 0,
                              () => 'must be >= 0',
                            ),
                            (value) => Number(value) <= 360,
                            () => 'must be <= 360',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      points: Type.Optional(
                        Type.Array(
                          Codec(
                            Type.Refine(
                              Type.String({
                                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                              }),
                              (value) => Number.isFinite(Number(value)),
                              () => 'must be a finite number',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                      ),
                      id: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          Type.Null(),
                        ]),
                      ),
                      label_id: Codec(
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
                      group: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.Refine(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                              (value) => Number(value) >= 0,
                              () => 'must be >= 0',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          Type.Null(),
                        ]),
                      ),
                      source: Type.Optional(Type.String({ minLength: 1, default: 'manual' })),
                      frame: Codec(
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
                      attributes: Type.Optional(
                        Type.Array(
                          Type.Object({
                            spec_id: Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            value: Type.String({ maxLength: 4096 }),
                          }),
                          { default: [] },
                        ),
                      ),
                      score: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.Refine(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  default: '1',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                              (value) => Number(value) >= 0,
                              () => 'must be >= 0',
                            ),
                            (value) => Number(value) <= 1,
                            () => 'must be <= 1',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                    }),
                  ),
                ),
              }),
              { default: [] },
            ),
          ),
          tracks: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                label_id: Codec(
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
                group: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                source: Type.Optional(Type.String({ minLength: 1, default: 'manual' })),
                frame: Codec(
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
                attributes: Type.Optional(
                  Type.Array(
                    Type.Object({
                      spec_id: Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      value: Type.String({ maxLength: 4096 }),
                    }),
                    { default: [] },
                  ),
                ),
                shapes: Type.Array(
                  Type.Object({
                    type: ShapeTypeSchema,
                    occluded: Type.Optional(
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
                    outside: Type.Optional(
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
                    z_order: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    rotation: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.Refine(
                              Type.String({
                                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                default: '0',
                              }),
                              (value) => Number.isFinite(Number(value)),
                              () => 'must be a finite number',
                            ),
                            (value) => Number(value) >= 0,
                            () => 'must be >= 0',
                          ),
                          (value) => Number(value) <= 360,
                          () => 'must be <= 360',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    points: Type.Optional(
                      Type.Array(
                        Codec(
                          Type.Refine(
                            Type.String({
                              pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                            }),
                            (value) => Number.isFinite(Number(value)),
                            () => 'must be a finite number',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                    ),
                    attributes: Type.Optional(
                      Type.Array(
                        Type.Object({
                          spec_id: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          value: Type.String({ maxLength: 4096 }),
                        }),
                        { default: [] },
                      ),
                    ),
                    id: Type.Optional(
                      Type.Union([
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        Type.Null(),
                      ]),
                    ),
                    frame: Codec(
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
                  }),
                ),
                elements: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          Type.Null(),
                        ]),
                      ),
                      label_id: Codec(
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
                      group: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.Refine(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                              (value) => Number(value) >= 0,
                              () => 'must be >= 0',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          Type.Null(),
                        ]),
                      ),
                      source: Type.Optional(Type.String({ minLength: 1, default: 'manual' })),
                      frame: Codec(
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
                      attributes: Type.Optional(
                        Type.Array(
                          Type.Object({
                            spec_id: Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            value: Type.String({ maxLength: 4096 }),
                          }),
                          { default: [] },
                        ),
                      ),
                      shapes: Type.Array(
                        Type.Object({
                          type: ShapeTypeSchema,
                          occluded: Type.Optional(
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
                          outside: Type.Optional(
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
                          z_order: Type.Optional(
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                          ),
                          rotation: Type.Optional(
                            Codec(
                              Type.Refine(
                                Type.Refine(
                                  Type.Refine(
                                    Type.String({
                                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                      default: '0',
                                    }),
                                    (value) => Number.isFinite(Number(value)),
                                    () => 'must be a finite number',
                                  ),
                                  (value) => Number(value) >= 0,
                                  () => 'must be >= 0',
                                ),
                                (value) => Number(value) <= 360,
                                () => 'must be <= 360',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                          ),
                          points: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                          ),
                          attributes: Type.Optional(
                            Type.Array(
                              Type.Object({
                                spec_id: Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                value: Type.String({ maxLength: 4096 }),
                              }),
                              { default: [] },
                            ),
                          ),
                          id: Type.Optional(
                            Type.Union([
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              Type.Null(),
                            ]),
                          ),
                          frame: Codec(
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
                        }),
                      ),
                    }),
                  ),
                ),
              }),
              { default: [] },
            ),
          ),
          intervals: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                label_id: Codec(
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
                group: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                source: Type.Optional(Type.String({ minLength: 1, default: 'manual' })),
                attributes: Type.Optional(
                  Type.Array(
                    Type.Object({
                      spec_id: Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      value: Type.String({ maxLength: 4096 }),
                    }),
                    { default: [] },
                  ),
                ),
                score: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                            default: '1',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                      (value) => Number(value) <= 1,
                      () => 'must be <= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                start: Codec(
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
                stop: Type.Union([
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
                  Type.Null(),
                ]),
              }),
              { default: [] },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:id/data',
    describeRoute({
      operationId: 'jobs_retrieve_data',
      summary: 'Get data of a job',
      tags: ['jobs'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          headers: {
            'X-Checksum': {
              schema: { type: 'string' },
              description: 'Data checksum, applicable for chunks only',
            },
            'X-Chunk-Size': {
              schema: { type: 'integer' },
              description: 'Decoded chunk size in bytes, applicable for chunks only',
            },
            'X-Updated-Date': {
              schema: { type: 'string', format: 'date-time' },
              description: 'Data update date, applicable for chunks only',
            },
          },
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'Data of a specific type',
        },
        '206': {
          headers: {
            'X-Checksum': {
              schema: { type: 'string' },
              description: 'Data checksum, applicable for chunks only',
            },
            'X-Chunk-Size': {
              schema: { type: 'integer' },
              description: 'Decoded chunk size in bytes, applicable for chunks only',
            },
            'X-Updated-Date': {
              schema: { type: 'string', format: 'date-time' },
              description: 'Data update date, applicable for chunks only',
            },
          },
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'Partial chunk data',
        },
        '416': {
          headers: {
            'X-Chunk-Size': {
              schema: { type: 'integer' },
              description: 'Decoded chunk size in bytes, applicable for chunks only',
            },
          },
          description: 'Requested range is not satisfiable',
        },
      },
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
          index: Type.Optional(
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
          number: Type.Optional(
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
          quality: Type.Optional(
            Type.Union([Type.Literal('compressed'), Type.Literal('original')]),
          ),
          type: Type.Union([
            Type.Literal('chunk'),
            Type.Literal('context_image'),
            Type.Literal('frame'),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:id/data/meta',
    describeRoute({
      operationId: 'jobs_retrieve_data_meta',
      summary: 'Get metainformation for media files in a job',
      tags: ['jobs'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(DataMetaReadSchema)),
            },
          },
          description: '',
        },
      },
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
    '/api/jobs/:id/data/meta',
    describeRoute({
      operationId: 'jobs_partial_update_data_meta',
      summary: 'Update metainformation for media files in a job',
      tags: ['jobs'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(DataMetaReadSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', toStandardSchemaV1(PatchedJobDataMetaWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/jobs/:id/dataset/export',
    describeRoute({
      operationId: 'jobs_create_dataset_export',
      description:
        'The request `POST /api/<projects|tasks|jobs>/id/dataset/export` will initialize\na background process to export a dataset. To check status of the process\nplease, use `GET /api/requests/<rq_id>` where **rq_id** is request ID returned in the response for this endpoint.\n',
      summary: 'Initialize process to export resource as a dataset in a specific format',
      tags: ['jobs'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '202': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(RqIdSchema)) },
          },
          description: 'Exporting has been started',
        },
        '405': { description: 'Format is not available' },
        '409': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(RqIdSchema)) },
          },
          description: 'Exporting is already in progress',
        },
      },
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
          cloud_storage_id: Type.Optional(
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
          filename: Type.Optional(Type.String()),
          format: Type.String(),
          location: Type.Optional(
            Type.Union([Type.Literal('cloud_storage'), Type.Literal('local')]),
          ),
          save_images: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:id/preview',
    describeRoute({
      operationId: 'jobs_retrieve_preview',
      summary: 'Get a preview image for a job',
      tags: ['jobs'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': { description: 'Job image preview' },
        '204': {
          description:
            'No media-derived preview is available. The client should render a placeholder image. Only returned when the request opts in via `Prefer: handling=empty`.',
        },
      },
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
    validator('header', toStandardSchemaV1(Type.Object({ prefer: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/jobs/:id/validation_layout',
    describeRoute({
      operationId: 'jobs_retrieve_validation_layout',
      summary: 'Allows getting current validation configuration',
      tags: ['jobs'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(JobValidationLayoutReadSchema)),
            },
          },
          description: '',
        },
      },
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
    '/api/jobs/:id/validation_layout',
    describeRoute({
      operationId: 'jobs_partial_update_validation_layout',
      description:
        "\nWARNING: this operation is not protected from race conditions.\nIt's up to the user to ensure no parallel calls to this operation happen.\nIt affects image access, including exports with images, backups, chunk downloading etc.\n",
      summary: 'Allows updating current validation configuration',
      tags: ['jobs'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(JobValidationLayoutReadSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', toStandardSchemaV1(PatchedJobValidationLayoutWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/labels',
    describeRoute({
      operationId: 'labels_list',
      summary: 'List labels',
      tags: ['labels'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(PaginatedLabelListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          color: Type.Optional(Type.String()),
          filter: Type.Optional(Type.String()),
          job_id: Type.Optional(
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
          name: Type.Optional(Type.String()),
          org: Type.Optional(Type.String()),
          org_id: Type.Optional(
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
          page_size: Type.Optional(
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
          parent: Type.Optional(Type.String()),
          parent_id: Type.Optional(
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
          project_id: Type.Optional(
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
          search: Type.Optional(Type.String()),
          sort: Type.Optional(Type.String()),
          task_id: Type.Optional(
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
              Type.Literal('any'),
              Type.Literal('cuboid'),
              Type.Literal('ellipse'),
              Type.Literal('mask'),
              Type.Literal('points'),
              Type.Literal('polygon'),
              Type.Literal('polyline'),
              Type.Literal('rectangle'),
              Type.Literal('skeleton'),
              Type.Literal('interval'),
              Type.Literal('tag'),
            ]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-organization': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/labels/:id',
    describeRoute({
      operationId: 'labels_retrieve',
      summary: 'Get label details',
      tags: ['labels'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(LabelSchema)) },
          },
          description: '',
        },
      },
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
    '/api/labels/:id',
    describeRoute({
      operationId: 'labels_destroy',
      description: 'To delete a sublabel, please use the PATCH method of the parent label.',
      summary: 'Delete a label',
      tags: ['labels'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'The label has been deleted' } },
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
    '/api/labels/:id',
    describeRoute({
      operationId: 'labels_partial_update',
      description: 'To modify a sublabel, please use the PATCH method of the parent label.',
      summary: 'Update a label',
      tags: ['labels'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(LabelSchema)) },
          },
          description: '',
        },
      },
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
    validator('json', toStandardSchemaV1(PatchedLabelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lambda/functions',
    describeRoute({
      operationId: 'lambda_list_functions',
      summary: 'Method returns a list of functions',
      tags: ['lambda'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '200': { description: 'No response body' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lambda/functions/:func_id',
    describeRoute({
      operationId: 'lambda_retrieve_functions',
      summary: 'Method returns the information about the function',
      tags: ['lambda'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'Information about the function',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ func_id: Type.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9_.-]*$' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/lambda/functions/:func_id',
    describeRoute({
      operationId: 'lambda_create_functions',
      description:
        "Allows to execute a function for immediate computation.\n\nIntended for short-lived executions, useful for interactive calls.\n\nWhen executed for interactive annotation, the job id must be specified\nin the 'job' input field. The task id is not required in this case,\nbut if it is specified, it must match the job task id.\n",
      tags: ['lambda'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '200': { description: 'Returns function invocation results' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ func_id: Type.String({ pattern: '^[a-zA-Z0-9][a-zA-Z0-9_.-]*$' }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(OnlineFunctionCallRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lambda/requests',
    describeRoute({
      operationId: 'lambda_list_requests',
      summary: 'Method returns a list of requests',
      tags: ['lambda'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(FunctionCallSchema))),
            },
          },
          description: '',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/lambda/requests',
    describeRoute({
      operationId: 'lambda_create_requests',
      summary: 'Method calls the function',
      tags: ['lambda'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(FunctionCallSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          org: Type.Optional(Type.String()),
          org_id: Type.Optional(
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-organization': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(FunctionCallRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/lambda/requests/:id',
    describeRoute({
      operationId: 'lambda_retrieve_requests',
      summary: 'Method returns the status of the request',
      tags: ['lambda'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(FunctionCallSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/lambda/requests/:id',
    describeRoute({
      operationId: 'lambda_delete_requests',
      summary: 'Method cancels the request',
      tags: ['lambda'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'No response body' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memberships',
    describeRoute({
      operationId: 'memberships_list',
      summary: 'List memberships',
      tags: ['memberships'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(PaginatedMembershipReadListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.String()),
          org: Type.Optional(Type.String()),
          org_id: Type.Optional(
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
          page_size: Type.Optional(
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
          role: Type.Optional(
            Type.Union([
              Type.Literal('worker'),
              Type.Literal('supervisor'),
              Type.Literal('maintainer'),
              Type.Literal('owner'),
            ]),
          ),
          search: Type.Optional(Type.String()),
          sort: Type.Optional(Type.String()),
          user: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-organization': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memberships/:id',
    describeRoute({
      operationId: 'memberships_retrieve',
      summary: 'Get membership details',
      tags: ['memberships'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(MembershipReadSchema)),
            },
          },
          description: '',
        },
      },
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
    '/api/memberships/:id',
    describeRoute({
      operationId: 'memberships_destroy',
      summary: 'Delete a membership',
      tags: ['memberships'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'The membership has been deleted' } },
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
    '/api/memberships/:id',
    describeRoute({
      operationId: 'memberships_partial_update',
      summary: 'Update a membership',
      tags: ['memberships'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(MembershipReadSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', toStandardSchemaV1(PatchedMembershipWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations',
    describeRoute({
      operationId: 'organizations_list',
      summary: 'List organizations',
      tags: ['organizations'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(PaginatedOrganizationReadListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          owner: Type.Optional(Type.String()),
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
          page_size: Type.Optional(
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
          search: Type.Optional(Type.String()),
          slug: Type.Optional(Type.String()),
          sort: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/organizations',
    describeRoute({
      operationId: 'organizations_create',
      summary: 'Create an organization',
      tags: ['organizations'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(OrganizationReadSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator('json', toStandardSchemaV1(OrganizationWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/organizations/:id',
    describeRoute({
      operationId: 'organizations_retrieve',
      summary: 'Get organization details',
      tags: ['organizations'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(OrganizationReadSchema)),
            },
          },
          description: '',
        },
      },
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
    '/api/organizations/:id',
    describeRoute({
      operationId: 'organizations_destroy',
      summary: 'Delete an organization',
      tags: ['organizations'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'The organization has been deleted' } },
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
    '/api/organizations/:id',
    describeRoute({
      operationId: 'organizations_partial_update',
      summary: 'Update an organization',
      tags: ['organizations'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(OrganizationReadSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', toStandardSchemaV1(PatchedOrganizationWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/projects',
    describeRoute({
      operationId: 'projects_list',
      summary: 'List projects',
      tags: ['projects'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(PaginatedProjectReadListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          assignee: Type.Optional(Type.String()),
          filter: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          org: Type.Optional(Type.String()),
          org_id: Type.Optional(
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
          owner: Type.Optional(Type.String()),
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
          page_size: Type.Optional(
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
          search: Type.Optional(Type.String()),
          sort: Type.Optional(Type.String()),
          status: Type.Optional(
            Type.Union([
              Type.Literal('annotation'),
              Type.Literal('validation'),
              Type.Literal('completed'),
            ]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-organization': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/projects',
    describeRoute({
      operationId: 'projects_create',
      summary: 'Create a project',
      tags: ['projects'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(ProjectReadSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          org: Type.Optional(Type.String()),
          org_id: Type.Optional(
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-organization': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(ProjectWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/projects/:id',
    describeRoute({
      operationId: 'projects_retrieve',
      summary: 'Get project details',
      tags: ['projects'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(ProjectReadSchema)),
            },
          },
          description: '',
        },
      },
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
    '/api/projects/:id',
    describeRoute({
      operationId: 'projects_destroy',
      summary: 'Delete a project',
      tags: ['projects'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'The project has been deleted' } },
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
    '/api/projects/:id',
    describeRoute({
      operationId: 'projects_partial_update',
      summary: 'Update a project',
      tags: ['projects'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(ProjectReadSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', toStandardSchemaV1(PatchedProjectWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/projects/:id/backup/export',
    describeRoute({
      operationId: 'projects_create_backup_export',
      description:
        'The request `POST /api/<projects|tasks>/id/backup/export` will initialize\na background process to backup a resource. To check status of the process\nplease, use `GET /api/requests/<rq_id>` where **rq_id** is request ID returned in the response for this endpoint.\n',
      summary: 'Initiate process to backup resource',
      tags: ['projects'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '202': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(RqIdSchema)) },
          },
          description: 'Creating a backup file has been started',
        },
        '400': { description: 'Wrong query parameters were passed' },
        '409': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(RqIdSchema)) },
          },
          description: 'The backup process has already been initiated and is not yet finished',
        },
      },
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
          cloud_storage_id: Type.Optional(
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
          filename: Type.Optional(Type.String()),
          lightweight: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          location: Type.Optional(
            Type.Union([Type.Literal('cloud_storage'), Type.Literal('local')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/projects/:id/dataset/',
    describeRoute({
      operationId: 'projects_create_dataset',
      description:
        '\nThe request POST /api/projects/id/dataset initiates a background process to import dataset into a project.\nPlease, use the GET /api/requests/<rq_id> endpoint for checking status of the process.\nThe `rq_id` parameter can be found in the response on initiating request.\n',
      summary: 'Import a dataset into a project',
      tags: ['projects'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '202': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(RqIdSchema)) },
          },
          description: 'Importing has been started',
        },
        '400': { description: 'Failed to import dataset' },
        '405': { description: 'Format is not available' },
      },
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
          cloud_storage_id: Type.Optional(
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
          filename: Type.Optional(Type.String()),
          format: Type.Optional(Type.String()),
          location: Type.Optional(
            Type.Union([Type.Literal('cloud_storage'), Type.Literal('local')]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DatasetFileRequestSchema)),
    validator('form', toStandardSchemaV1(DatasetFileRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/projects/:id/dataset/export',
    describeRoute({
      operationId: 'projects_create_dataset_export',
      description:
        'The request `POST /api/<projects|tasks|jobs>/id/dataset/export` will initialize\na background process to export a dataset. To check status of the process\nplease, use `GET /api/requests/<rq_id>` where **rq_id** is request ID returned in the response for this endpoint.\n',
      summary: 'Initialize process to export resource as a dataset in a specific format',
      tags: ['projects'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '202': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(RqIdSchema)) },
          },
          description: 'Exporting has been started',
        },
        '405': { description: 'Format is not available' },
        '409': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(RqIdSchema)) },
          },
          description: 'Exporting is already in progress',
        },
      },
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
          cloud_storage_id: Type.Optional(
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
          filename: Type.Optional(Type.String()),
          format: Type.String(),
          location: Type.Optional(
            Type.Union([Type.Literal('cloud_storage'), Type.Literal('local')]),
          ),
          save_images: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/projects/:id/preview',
    describeRoute({
      operationId: 'projects_retrieve_preview',
      summary: 'Get a preview image for a project',
      tags: ['projects'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': { description: 'Project image preview' },
        '204': {
          description:
            'No media-derived preview is available. The client should render a placeholder image. Only returned when the request opts in via `Prefer: handling=empty`.',
        },
        '404': { description: 'Project image preview not found' },
      },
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
    validator('header', toStandardSchemaV1(Type.Object({ prefer: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/projects/backup/',
    describeRoute({
      operationId: 'projects_create_backup',
      description:
        '\nThe backup import process is as follows:\n\nThe first request POST /api/projects/backup schedules a background job on the server\nin which the process of creating a project from the uploaded backup is carried out.\n\nTo check the status of the import process, use GET /api/requests/rq_id,\nwhere rq_id is the request ID obtained from the response to the previous request.\n\nOnce the import completes successfully, the response will contain the ID\nof the newly created project in the result_id field.\n',
      summary: 'Recreate a project from a backup',
      tags: ['projects'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '202': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(RqIdSchema)) },
          },
          description: 'Import of the backup file has started',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cloud_storage_id: Type.Optional(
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
          filename: Type.Optional(Type.String()),
          location: Type.Optional(
            Type.Union([Type.Literal('cloud_storage'), Type.Literal('local')], {
              default: 'local',
            }),
          ),
          org: Type.Optional(Type.String()),
          org_id: Type.Optional(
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-organization': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(ProjectFileRequestSchema)),
    validator('form', toStandardSchemaV1(ProjectFileRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quality/conflicts',
    describeRoute({
      operationId: 'quality_list_conflicts',
      summary: 'List annotation conflicts in a quality report',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(PaginatedAnnotationConflictListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.String()),
          frame: Type.Optional(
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
          job_id: Type.Optional(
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
          org: Type.Optional(Type.String()),
          org_id: Type.Optional(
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
          page_size: Type.Optional(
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
          project_id: Type.Optional(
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
          report_id: Type.Optional(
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
          severity: Type.Optional(Type.Literal('error')),
          sort: Type.Optional(Type.String()),
          task_id: Type.Optional(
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
              Type.Literal('missing_annotation'),
              Type.Literal('extra_annotation'),
              Type.Literal('mismatching_label'),
              Type.Literal('mismatching_direction'),
              Type.Literal('mismatching_attributes'),
              Type.Literal('mismatching_groups'),
              Type.Literal('covered_annotation'),
            ]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-organization': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quality/reports',
    describeRoute({
      operationId: 'quality_list_reports',
      description:
        'The "target" parameter is required when the "task_id" or "project_id"\nfilter is used.\n\nThe "parent_id" filter requires the "target" parameter. Valid parent\nreport target to requested target combinations are: task to job,\nproject to task, and project to job.\n\nPlease note that a report can be reused in several parent reports,\nbut the "parent_id" field in responses will include only the first parent report id.\nFiltering project report children with target "job" still returns all the relevant\nnested job reports, even though their response "parent_id" values refer to task reports.\n',
      summary: 'Method returns a paginated list of quality reports.',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(PaginatedQualityReportListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.String()),
          include_legacy: Type.Optional(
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
          job_id: Type.Optional(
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
          org: Type.Optional(Type.String()),
          org_id: Type.Optional(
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
          page_size: Type.Optional(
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
          parent_id: Type.Optional(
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
          project_id: Type.Optional(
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
          target: Type.Optional(
            Type.Union([Type.Literal('job'), Type.Literal('project'), Type.Literal('task')]),
          ),
          task_id: Type.Optional(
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-organization': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/quality/reports',
    describeRoute({
      operationId: 'quality_create_report',
      description:
        'Deprecation warning: Utilizing this endpoint to check the computation status is no longer possible.\nConsider using common requests API: GET /api/requests/<rq_id>\n',
      summary: 'Create a quality report',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(QualityReportSchema)),
            },
          },
          description: '',
        },
        '202': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(RqIdSchema)) },
          },
          description:
            'A quality report request has been enqueued, the request id is returned.\nThe request status can be checked at this endpoint by passing the rq_id\nas the query parameter. If the request id is specified, this response\nmeans the quality report request is queued or is being processed.\n',
        },
        '400': { description: 'Invalid or failed request, check the response data for details' },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ rq_id: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(QualityReportCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quality/reports/:id',
    describeRoute({
      operationId: 'quality_retrieve_report',
      summary: 'Get quality report details',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(QualityReportSchema)),
            },
          },
          description: '',
        },
      },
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
    '/api/quality/reports/:id/confusion',
    describeRoute({
      operationId: 'quality_retrieve_report_confusion',
      summary: 'Download quality report confusion matrices',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'ZIP archive with per-requirement confusion matrices',
        },
      },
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
    '/api/quality/reports/:id/confusion/matrix',
    describeRoute({
      operationId: 'quality_retrieve_report_requirement_confusion',
      summary: 'Get a quality report requirement confusion matrix',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(QualityReportConfusionMatrixSchema)),
            },
            'text/csv': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'JSON confusion matrix for the requested quality requirement',
        },
        '404': { description: 'Requirement confusion matrix was not found' },
      },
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
          format: Type.Optional(
            Type.Union([Type.Literal('csv'), Type.Literal('json')], { default: 'json' }),
          ),
          requirement: Codec(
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
    '/api/quality/reports/:id/data',
    describeRoute({
      operationId: 'quality_retrieve_report_data',
      summary: 'Get quality report contents',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: '',
        },
      },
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
        Type.Object({ format: Type.Optional(Type.Literal('json', { default: 'json' })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quality/settings',
    describeRoute({
      operationId: 'quality_list_settings',
      description:
        'Please note that child task settings are included by default\nif the "project_id" filter is used.\nIf you want to restrict results only to a specific parent type, use the "parent_type" parameter.\n',
      summary: 'List quality settings instances',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(PaginatedQualitySettingsListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.String()),
          inherit: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          org: Type.Optional(Type.String()),
          org_id: Type.Optional(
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
          page_size: Type.Optional(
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
          parent_type: Type.Optional(Type.Union([Type.Literal('project'), Type.Literal('task')])),
          project_id: Type.Optional(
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
          task_id: Type.Optional(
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-organization': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quality/settings/:id',
    describeRoute({
      operationId: 'quality_retrieve_settings',
      summary: 'Get quality settings instance details',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(QualitySettingsSchema)),
            },
          },
          description: '',
        },
      },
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
  .put(
    '/api/quality/settings/:id',
    describeRoute({
      operationId: 'quality_update_settings',
      summary: 'Replace a quality settings instance',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(QualitySettingsSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', toStandardSchemaV1(QualitySettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/quality/settings/:id',
    describeRoute({
      operationId: 'quality_partial_update_settings',
      summary: 'Update a quality settings instance',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(QualitySettingsSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', toStandardSchemaV1(PatchedQualitySettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quality/settings/requirements',
    describeRoute({
      operationId: 'quality_list_settings_requirements',
      summary: 'List quality requirements',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(PaginatedQualityRequirementListItemListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          annotation_type: Type.Optional(
            Type.Union([
              Type.Literal('tag'),
              Type.Literal('rectangle'),
              Type.Literal('skeleton'),
              Type.Literal('skeleton_keypoint'),
              Type.Literal('points'),
              Type.Literal('polyline'),
              Type.Literal('mask'),
              Type.Literal('polygon'),
              Type.Literal('ellipse'),
            ]),
          ),
          enabled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          filter: Type.Optional(Type.String()),
          org: Type.Optional(Type.String()),
          org_id: Type.Optional(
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
          page_size: Type.Optional(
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
          project_id: Type.Optional(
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
          settings_id: Type.Optional(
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
          task_id: Type.Optional(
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-organization': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/quality/settings/requirements',
    describeRoute({
      operationId: 'quality_create_settings_requirements',
      summary: 'Create a quality requirement',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(QualityRequirementSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator('json', toStandardSchemaV1(QualityRequirementRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quality/settings/requirements/:id',
    describeRoute({
      operationId: 'quality_retrieve_settings_requirements',
      summary: 'Get quality requirement details',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(QualityRequirementSchema)),
            },
          },
          description: '',
        },
      },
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
  .put(
    '/api/quality/settings/requirements/:id',
    describeRoute({
      operationId: 'quality_update_settings_requirements',
      summary: 'Replace a quality requirement',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(QualityRequirementSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', toStandardSchemaV1(QualityRequirementRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/quality/settings/requirements/:id',
    describeRoute({
      operationId: 'quality_destroy_settings_requirements',
      summary: 'Delete a quality requirement',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'Requirement deleted' } },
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
    '/api/quality/settings/requirements/:id',
    describeRoute({
      operationId: 'quality_partial_update_settings_requirements',
      summary: 'Update a quality requirement',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(QualityRequirementSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', toStandardSchemaV1(PatchedQualityRequirementRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/quality/settings/requirements/bulk',
    describeRoute({
      operationId: 'quality_create_settings_requirements_bulk',
      summary: 'Create a hierarchy of quality requirements',
      tags: ['quality'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(QualityRequirementSchema))),
            },
          },
          description: '',
        },
      },
    }),
    validator('json', toStandardSchemaV1(QualityRequirementBulkCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/requests',
    describeRoute({
      operationId: 'requests_list',
      summary: 'List requests',
      tags: ['requests'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(PaginatedRequestListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          action: Type.Optional(Type.String()),
          filter: Type.Optional(Type.String()),
          format: Type.Optional(Type.String()),
          job_id: Type.Optional(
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
          org: Type.Optional(Type.String()),
          org_id: Type.Optional(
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
          page_size: Type.Optional(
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
          project_id: Type.Optional(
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
          status: Type.Optional(
            Type.Union([
              Type.Literal('queued'),
              Type.Literal('started'),
              Type.Literal('failed'),
              Type.Literal('finished'),
            ]),
          ),
          subresource: Type.Optional(Type.String()),
          target: Type.Optional(Type.String()),
          task_id: Type.Optional(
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
    '/api/requests/:id',
    describeRoute({
      operationId: 'requests_retrieve',
      summary: 'Get request details',
      tags: ['requests'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(RequestSchema)) },
          },
          description: '',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/requests/:id/cancel',
    describeRoute({
      operationId: 'requests_create_cancel',
      summary: 'Cancel request',
      tags: ['requests'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '200': { description: 'The request has been cancelled' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/schema/',
    describeRoute({
      operationId: 'schema_retrieve',
      description:
        'OpenApi3 schema for this API. Format can be selected via content negotiation.\n\n- YAML: application/vnd.oai.openapi\n- JSON: application/vnd.oai.openapi+json',
      tags: ['schema'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.oai.openapi': {
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
            'application/yaml': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
            'application/vnd.oai.openapi+json': {
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          lang: Type.Optional(
            Type.Union([
              Type.Literal('af'),
              Type.Literal('ar'),
              Type.Literal('ar-dz'),
              Type.Literal('ast'),
              Type.Literal('az'),
              Type.Literal('be'),
              Type.Literal('bg'),
              Type.Literal('bn'),
              Type.Literal('br'),
              Type.Literal('bs'),
              Type.Literal('ca'),
              Type.Literal('ckb'),
              Type.Literal('cs'),
              Type.Literal('cy'),
              Type.Literal('da'),
              Type.Literal('de'),
              Type.Literal('dsb'),
              Type.Literal('el'),
              Type.Literal('en'),
              Type.Literal('en-au'),
              Type.Literal('en-gb'),
              Type.Literal('eo'),
              Type.Literal('es'),
              Type.Literal('es-ar'),
              Type.Literal('es-co'),
              Type.Literal('es-mx'),
              Type.Literal('es-ni'),
              Type.Literal('es-ve'),
              Type.Literal('et'),
              Type.Literal('eu'),
              Type.Literal('fa'),
              Type.Literal('fi'),
              Type.Literal('fr'),
              Type.Literal('fy'),
              Type.Literal('ga'),
              Type.Literal('gd'),
              Type.Literal('gl'),
              Type.Literal('he'),
              Type.Literal('hi'),
              Type.Literal('hr'),
              Type.Literal('hsb'),
              Type.Literal('hu'),
              Type.Literal('hy'),
              Type.Literal('ia'),
              Type.Literal('id'),
              Type.Literal('ig'),
              Type.Literal('io'),
              Type.Literal('is'),
              Type.Literal('it'),
              Type.Literal('ja'),
              Type.Literal('ka'),
              Type.Literal('kab'),
              Type.Literal('kk'),
              Type.Literal('km'),
              Type.Literal('kn'),
              Type.Literal('ko'),
              Type.Literal('ky'),
              Type.Literal('lb'),
              Type.Literal('lt'),
              Type.Literal('lv'),
              Type.Literal('mk'),
              Type.Literal('ml'),
              Type.Literal('mn'),
              Type.Literal('mr'),
              Type.Literal('ms'),
              Type.Literal('my'),
              Type.Literal('nb'),
              Type.Literal('ne'),
              Type.Literal('nl'),
              Type.Literal('nn'),
              Type.Literal('os'),
              Type.Literal('pa'),
              Type.Literal('pl'),
              Type.Literal('pt'),
              Type.Literal('pt-br'),
              Type.Literal('ro'),
              Type.Literal('ru'),
              Type.Literal('sk'),
              Type.Literal('sl'),
              Type.Literal('sq'),
              Type.Literal('sr'),
              Type.Literal('sr-latn'),
              Type.Literal('sv'),
              Type.Literal('sw'),
              Type.Literal('ta'),
              Type.Literal('te'),
              Type.Literal('tg'),
              Type.Literal('th'),
              Type.Literal('tk'),
              Type.Literal('tr'),
              Type.Literal('tt'),
              Type.Literal('udm'),
              Type.Literal('ug'),
              Type.Literal('uk'),
              Type.Literal('ur'),
              Type.Literal('uz'),
              Type.Literal('vi'),
              Type.Literal('zh-hans'),
              Type.Literal('zh-hant'),
            ]),
          ),
          scheme: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('yaml')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/server/about',
    describeRoute({
      operationId: 'server_retrieve_about',
      summary: 'Get basic CVAT information',
      tags: ['server'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(AboutSchema)) },
          },
          description: '',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/server/annotation/formats',
    describeRoute({
      operationId: 'server_retrieve_annotation_formats',
      summary: 'Get supported annotation formats',
      tags: ['server'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(DatasetFormatsSchema)),
            },
          },
          description: '',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/server/plugins',
    describeRoute({
      operationId: 'server_retrieve_plugins',
      summary: 'Get enabled plugins',
      tags: ['server'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(PluginsSchema)) },
          },
          description: '',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/server/share',
    describeRoute({
      operationId: 'server_list_share',
      summary: 'List files/directories in the mounted share',
      tags: ['server'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(Type.Array(FileInfoSchema))),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          directory: Type.Optional(Type.String()),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks',
    describeRoute({
      operationId: 'tasks_list',
      summary: 'List tasks',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(PaginatedTaskReadListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          assignee: Type.Optional(Type.String()),
          dimension: Type.Optional(
            Type.Union([Type.Literal('1d'), Type.Literal('2d'), Type.Literal('3d')]),
          ),
          filter: Type.Optional(Type.String()),
          media_type: Type.Optional(
            Type.Union([Type.Literal('image'), Type.Literal('point_cloud'), Type.Literal('audio')]),
          ),
          mode: Type.Optional(
            Type.Union([Type.Literal('annotation'), Type.Literal('interpolation')]),
          ),
          name: Type.Optional(Type.String()),
          org: Type.Optional(Type.String()),
          org_id: Type.Optional(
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
          owner: Type.Optional(Type.String()),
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
          page_size: Type.Optional(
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
          project_id: Type.Optional(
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
          project_name: Type.Optional(Type.String()),
          search: Type.Optional(Type.String()),
          sort: Type.Optional(Type.String()),
          status: Type.Optional(
            Type.Union([
              Type.Literal('annotation'),
              Type.Literal('validation'),
              Type.Literal('completed'),
            ]),
          ),
          subset: Type.Optional(Type.String()),
          tracker_link: Type.Optional(Type.String()),
          validation_mode: Type.Optional(Type.Union([Type.Literal('gt'), Type.Literal('gt_pool')])),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-organization': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tasks',
    describeRoute({
      operationId: 'tasks_create',
      description:
        'The new task will not have any attached images or videos.\nTo attach them, use the /api/tasks/<id>/data endpoint.\n',
      summary: 'Create a task',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(TaskReadSchema)) },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          org: Type.Optional(Type.String()),
          org_id: Type.Optional(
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-organization': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(TaskWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks/:id',
    describeRoute({
      operationId: 'tasks_retrieve',
      summary: 'Get task details',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(TaskReadSchema)) },
          },
          description: '',
        },
      },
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
    '/api/tasks/:id',
    describeRoute({
      operationId: 'tasks_destroy',
      description: 'All attached jobs, annotations and data will be deleted as well.',
      summary: 'Delete a task',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'The task has been deleted' } },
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
    '/api/tasks/:id',
    describeRoute({
      operationId: 'tasks_partial_update',
      summary: 'Update a task',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(TaskReadSchema)) },
          },
          description: '',
        },
      },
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
    validator('json', toStandardSchemaV1(PatchedTaskWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks/:id/annotations/',
    describeRoute({
      operationId: 'tasks_retrieve_annotations',
      summary: 'Get task annotations',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(LabeledDataSchema)),
            },
          },
          description: '',
        },
        '400': { description: 'Exporting without data is not allowed' },
        '410': { description: 'API endpoint no longer handles exporting process' },
      },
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
  .put(
    '/api/tasks/:id/annotations/',
    describeRoute({
      operationId: 'tasks_update_annotations',
      summary: 'Replace task annotations',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '200': { description: 'Annotations have been replaced' } },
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
    validator('json', toStandardSchemaV1(LabeledDataRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          version: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                label_id: Codec(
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
                group: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                source: Type.Optional(Type.String({ minLength: 1, default: 'manual' })),
                frame: Codec(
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
                attributes: Type.Optional(
                  Type.Array(
                    Type.Object({
                      spec_id: Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      value: Type.String({ maxLength: 4096 }),
                    }),
                    { default: [] },
                  ),
                ),
              }),
              { default: [] },
            ),
          ),
          shapes: Type.Optional(
            Type.Array(
              Type.Object({
                type: ShapeTypeSchema,
                occluded: Type.Optional(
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
                outside: Type.Optional(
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
                z_order: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                rotation: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                            default: '0',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                      (value) => Number(value) <= 360,
                      () => 'must be <= 360',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                points: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                ),
                id: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                label_id: Codec(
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
                group: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                source: Type.Optional(Type.String({ minLength: 1, default: 'manual' })),
                frame: Codec(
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
                attributes: Type.Optional(
                  Type.Array(
                    Type.Object({
                      spec_id: Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      value: Type.String({ maxLength: 4096 }),
                    }),
                    { default: [] },
                  ),
                ),
                score: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                            default: '1',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                      (value) => Number(value) <= 1,
                      () => 'must be <= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                elements: Type.Optional(
                  Type.Array(
                    Type.Object({
                      type: ShapeTypeSchema,
                      occluded: Type.Optional(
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
                      outside: Type.Optional(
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
                      z_order: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      rotation: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.Refine(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  default: '0',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                              (value) => Number(value) >= 0,
                              () => 'must be >= 0',
                            ),
                            (value) => Number(value) <= 360,
                            () => 'must be <= 360',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      points: Type.Optional(
                        Type.Array(
                          Codec(
                            Type.Refine(
                              Type.String({
                                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                              }),
                              (value) => Number.isFinite(Number(value)),
                              () => 'must be a finite number',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                      ),
                      id: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          Type.Null(),
                        ]),
                      ),
                      label_id: Codec(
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
                      group: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.Refine(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                              (value) => Number(value) >= 0,
                              () => 'must be >= 0',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          Type.Null(),
                        ]),
                      ),
                      source: Type.Optional(Type.String({ minLength: 1, default: 'manual' })),
                      frame: Codec(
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
                      attributes: Type.Optional(
                        Type.Array(
                          Type.Object({
                            spec_id: Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            value: Type.String({ maxLength: 4096 }),
                          }),
                          { default: [] },
                        ),
                      ),
                      score: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.Refine(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  default: '1',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                              (value) => Number(value) >= 0,
                              () => 'must be >= 0',
                            ),
                            (value) => Number(value) <= 1,
                            () => 'must be <= 1',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                    }),
                  ),
                ),
              }),
              { default: [] },
            ),
          ),
          tracks: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                label_id: Codec(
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
                group: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                source: Type.Optional(Type.String({ minLength: 1, default: 'manual' })),
                frame: Codec(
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
                attributes: Type.Optional(
                  Type.Array(
                    Type.Object({
                      spec_id: Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      value: Type.String({ maxLength: 4096 }),
                    }),
                    { default: [] },
                  ),
                ),
                shapes: Type.Array(
                  Type.Object({
                    type: ShapeTypeSchema,
                    occluded: Type.Optional(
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
                    outside: Type.Optional(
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
                    z_order: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    rotation: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.Refine(
                              Type.String({
                                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                default: '0',
                              }),
                              (value) => Number.isFinite(Number(value)),
                              () => 'must be a finite number',
                            ),
                            (value) => Number(value) >= 0,
                            () => 'must be >= 0',
                          ),
                          (value) => Number(value) <= 360,
                          () => 'must be <= 360',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    points: Type.Optional(
                      Type.Array(
                        Codec(
                          Type.Refine(
                            Type.String({
                              pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                            }),
                            (value) => Number.isFinite(Number(value)),
                            () => 'must be a finite number',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                    ),
                    attributes: Type.Optional(
                      Type.Array(
                        Type.Object({
                          spec_id: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          value: Type.String({ maxLength: 4096 }),
                        }),
                        { default: [] },
                      ),
                    ),
                    id: Type.Optional(
                      Type.Union([
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        Type.Null(),
                      ]),
                    ),
                    frame: Codec(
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
                  }),
                ),
                elements: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          Type.Null(),
                        ]),
                      ),
                      label_id: Codec(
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
                      group: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.Refine(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                              (value) => Number(value) >= 0,
                              () => 'must be >= 0',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          Type.Null(),
                        ]),
                      ),
                      source: Type.Optional(Type.String({ minLength: 1, default: 'manual' })),
                      frame: Codec(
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
                      attributes: Type.Optional(
                        Type.Array(
                          Type.Object({
                            spec_id: Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            value: Type.String({ maxLength: 4096 }),
                          }),
                          { default: [] },
                        ),
                      ),
                      shapes: Type.Array(
                        Type.Object({
                          type: ShapeTypeSchema,
                          occluded: Type.Optional(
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
                          outside: Type.Optional(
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
                          z_order: Type.Optional(
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                          ),
                          rotation: Type.Optional(
                            Codec(
                              Type.Refine(
                                Type.Refine(
                                  Type.Refine(
                                    Type.String({
                                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                      default: '0',
                                    }),
                                    (value) => Number.isFinite(Number(value)),
                                    () => 'must be a finite number',
                                  ),
                                  (value) => Number(value) >= 0,
                                  () => 'must be >= 0',
                                ),
                                (value) => Number(value) <= 360,
                                () => 'must be <= 360',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                          ),
                          points: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                          ),
                          attributes: Type.Optional(
                            Type.Array(
                              Type.Object({
                                spec_id: Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                value: Type.String({ maxLength: 4096 }),
                              }),
                              { default: [] },
                            ),
                          ),
                          id: Type.Optional(
                            Type.Union([
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              Type.Null(),
                            ]),
                          ),
                          frame: Codec(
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
                        }),
                      ),
                    }),
                  ),
                ),
              }),
              { default: [] },
            ),
          ),
          intervals: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                label_id: Codec(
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
                group: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                source: Type.Optional(Type.String({ minLength: 1, default: 'manual' })),
                attributes: Type.Optional(
                  Type.Array(
                    Type.Object({
                      spec_id: Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      value: Type.String({ maxLength: 4096 }),
                    }),
                    { default: [] },
                  ),
                ),
                score: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                            default: '1',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                      (value) => Number(value) <= 1,
                      () => 'must be <= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                start: Codec(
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
                stop: Type.Union([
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
                  Type.Null(),
                ]),
              }),
              { default: [] },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tasks/:id/annotations/',
    describeRoute({
      operationId: 'tasks_create_annotations',
      description:
        '\nThe request POST /api/tasks/id/annotations initiates a background process to import annotations into a task.\nPlease, use the GET /api/requests/<rq_id> endpoint for checking status of the process.\nThe `rq_id` parameter can be found in the response on initiating request.\n',
      summary: 'Import annotations into a task',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': { description: 'Uploading has finished' },
        '202': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(RqIdSchema)) },
          },
          description: 'Uploading has been started',
        },
        '405': { description: 'Format is not available' },
      },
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
          cloud_storage_id: Type.Optional(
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
          filename: Type.Optional(Type.String()),
          format: Type.Optional(Type.String()),
          import_mode: Type.Optional(
            Type.Union([Type.Literal('append'), Type.Literal('replace')], { default: 'replace' }),
          ),
          location: Type.Optional(
            Type.Union([Type.Literal('cloud_storage'), Type.Literal('local')]),
          ),
          use_default_location: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AnnotationFileRequestSchema)),
    validator('form', toStandardSchemaV1(AnnotationFileRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/tasks/:id/annotations/',
    describeRoute({
      operationId: 'tasks_destroy_annotations',
      summary: 'Delete task annotations',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'The annotation has been deleted' } },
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
    '/api/tasks/:id/annotations/',
    describeRoute({
      operationId: 'tasks_partial_update_annotations',
      summary: 'Update task annotations',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(LabeledDataSchema)),
            },
          },
          description: '',
        },
      },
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
          action: Type.Union([
            Type.Literal('create'),
            Type.Literal('delete'),
            Type.Literal('update'),
          ]),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PatchedLabeledDataRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          version: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          tags: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                label_id: Codec(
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
                group: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                source: Type.Optional(Type.String({ minLength: 1, default: 'manual' })),
                frame: Codec(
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
                attributes: Type.Optional(
                  Type.Array(
                    Type.Object({
                      spec_id: Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      value: Type.String({ maxLength: 4096 }),
                    }),
                    { default: [] },
                  ),
                ),
              }),
              { default: [] },
            ),
          ),
          shapes: Type.Optional(
            Type.Array(
              Type.Object({
                type: ShapeTypeSchema,
                occluded: Type.Optional(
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
                outside: Type.Optional(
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
                z_order: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                rotation: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                            default: '0',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                      (value) => Number(value) <= 360,
                      () => 'must be <= 360',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                points: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                ),
                id: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                label_id: Codec(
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
                group: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                source: Type.Optional(Type.String({ minLength: 1, default: 'manual' })),
                frame: Codec(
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
                attributes: Type.Optional(
                  Type.Array(
                    Type.Object({
                      spec_id: Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      value: Type.String({ maxLength: 4096 }),
                    }),
                    { default: [] },
                  ),
                ),
                score: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                            default: '1',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                      (value) => Number(value) <= 1,
                      () => 'must be <= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                elements: Type.Optional(
                  Type.Array(
                    Type.Object({
                      type: ShapeTypeSchema,
                      occluded: Type.Optional(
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
                      outside: Type.Optional(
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
                      z_order: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      rotation: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.Refine(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  default: '0',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                              (value) => Number(value) >= 0,
                              () => 'must be >= 0',
                            ),
                            (value) => Number(value) <= 360,
                            () => 'must be <= 360',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                      points: Type.Optional(
                        Type.Array(
                          Codec(
                            Type.Refine(
                              Type.String({
                                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                              }),
                              (value) => Number.isFinite(Number(value)),
                              () => 'must be a finite number',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                        ),
                      ),
                      id: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          Type.Null(),
                        ]),
                      ),
                      label_id: Codec(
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
                      group: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.Refine(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                              (value) => Number(value) >= 0,
                              () => 'must be >= 0',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          Type.Null(),
                        ]),
                      ),
                      source: Type.Optional(Type.String({ minLength: 1, default: 'manual' })),
                      frame: Codec(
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
                      attributes: Type.Optional(
                        Type.Array(
                          Type.Object({
                            spec_id: Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            value: Type.String({ maxLength: 4096 }),
                          }),
                          { default: [] },
                        ),
                      ),
                      score: Type.Optional(
                        Codec(
                          Type.Refine(
                            Type.Refine(
                              Type.Refine(
                                Type.String({
                                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  default: '1',
                                }),
                                (value) => Number.isFinite(Number(value)),
                                () => 'must be a finite number',
                              ),
                              (value) => Number(value) >= 0,
                              () => 'must be >= 0',
                            ),
                            (value) => Number(value) <= 1,
                            () => 'must be <= 1',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                    }),
                  ),
                ),
              }),
              { default: [] },
            ),
          ),
          tracks: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                label_id: Codec(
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
                group: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                source: Type.Optional(Type.String({ minLength: 1, default: 'manual' })),
                frame: Codec(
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
                attributes: Type.Optional(
                  Type.Array(
                    Type.Object({
                      spec_id: Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      value: Type.String({ maxLength: 4096 }),
                    }),
                    { default: [] },
                  ),
                ),
                shapes: Type.Array(
                  Type.Object({
                    type: ShapeTypeSchema,
                    occluded: Type.Optional(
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
                    outside: Type.Optional(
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
                    z_order: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    rotation: Type.Optional(
                      Codec(
                        Type.Refine(
                          Type.Refine(
                            Type.Refine(
                              Type.String({
                                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                default: '0',
                              }),
                              (value) => Number.isFinite(Number(value)),
                              () => 'must be a finite number',
                            ),
                            (value) => Number(value) >= 0,
                            () => 'must be >= 0',
                          ),
                          (value) => Number(value) <= 360,
                          () => 'must be <= 360',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                    ),
                    points: Type.Optional(
                      Type.Array(
                        Codec(
                          Type.Refine(
                            Type.String({
                              pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                            }),
                            (value) => Number.isFinite(Number(value)),
                            () => 'must be a finite number',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                      ),
                    ),
                    attributes: Type.Optional(
                      Type.Array(
                        Type.Object({
                          spec_id: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          value: Type.String({ maxLength: 4096 }),
                        }),
                        { default: [] },
                      ),
                    ),
                    id: Type.Optional(
                      Type.Union([
                        Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        Type.Null(),
                      ]),
                    ),
                    frame: Codec(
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
                  }),
                ),
                elements: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          Type.Null(),
                        ]),
                      ),
                      label_id: Codec(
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
                      group: Type.Optional(
                        Type.Union([
                          Codec(
                            Type.Refine(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                              (value) => Number(value) >= 0,
                              () => 'must be >= 0',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          Type.Null(),
                        ]),
                      ),
                      source: Type.Optional(Type.String({ minLength: 1, default: 'manual' })),
                      frame: Codec(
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
                      attributes: Type.Optional(
                        Type.Array(
                          Type.Object({
                            spec_id: Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            value: Type.String({ maxLength: 4096 }),
                          }),
                          { default: [] },
                        ),
                      ),
                      shapes: Type.Array(
                        Type.Object({
                          type: ShapeTypeSchema,
                          occluded: Type.Optional(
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
                          outside: Type.Optional(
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
                          z_order: Type.Optional(
                            Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                          ),
                          rotation: Type.Optional(
                            Codec(
                              Type.Refine(
                                Type.Refine(
                                  Type.Refine(
                                    Type.String({
                                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                      default: '0',
                                    }),
                                    (value) => Number.isFinite(Number(value)),
                                    () => 'must be a finite number',
                                  ),
                                  (value) => Number(value) >= 0,
                                  () => 'must be >= 0',
                                ),
                                (value) => Number(value) <= 360,
                                () => 'must be <= 360',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                          ),
                          points: Type.Optional(
                            Type.Array(
                              Codec(
                                Type.Refine(
                                  Type.String({
                                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                                  }),
                                  (value) => Number.isFinite(Number(value)),
                                  () => 'must be a finite number',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                            ),
                          ),
                          attributes: Type.Optional(
                            Type.Array(
                              Type.Object({
                                spec_id: Codec(
                                  Type.Refine(
                                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                    (value) => Number.isSafeInteger(Number(value)),
                                    () => 'must be a safe integer',
                                  ),
                                )
                                  .Decode((value) => Number(value))
                                  .Encode((value) => String(value)),
                                value: Type.String({ maxLength: 4096 }),
                              }),
                              { default: [] },
                            ),
                          ),
                          id: Type.Optional(
                            Type.Union([
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              Type.Null(),
                            ]),
                          ),
                          frame: Codec(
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
                        }),
                      ),
                    }),
                  ),
                ),
              }),
              { default: [] },
            ),
          ),
          intervals: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                label_id: Codec(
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
                group: Type.Optional(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.Null(),
                  ]),
                ),
                source: Type.Optional(Type.String({ minLength: 1, default: 'manual' })),
                attributes: Type.Optional(
                  Type.Array(
                    Type.Object({
                      spec_id: Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      value: Type.String({ maxLength: 4096 }),
                    }),
                    { default: [] },
                  ),
                ),
                score: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                            default: '1',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                      (value) => Number(value) <= 1,
                      () => 'must be <= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                start: Codec(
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
                stop: Type.Union([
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
                  Type.Null(),
                ]),
              }),
              { default: [] },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tasks/:id/backup/export',
    describeRoute({
      operationId: 'tasks_create_backup_export',
      description:
        'The request `POST /api/<projects|tasks>/id/backup/export` will initialize\na background process to backup a resource. To check status of the process\nplease, use `GET /api/requests/<rq_id>` where **rq_id** is request ID returned in the response for this endpoint.\n',
      summary: 'Initiate process to backup resource',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '202': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(RqIdSchema)) },
          },
          description: 'Creating a backup file has been started',
        },
        '400': { description: 'Wrong query parameters were passed' },
        '409': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(RqIdSchema)) },
          },
          description: 'The backup process has already been initiated and is not yet finished',
        },
      },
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
          cloud_storage_id: Type.Optional(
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
          filename: Type.Optional(Type.String()),
          lightweight: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          location: Type.Optional(
            Type.Union([Type.Literal('cloud_storage'), Type.Literal('local')]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks/:id/data/',
    describeRoute({
      operationId: 'tasks_retrieve_data',
      summary: 'Get data of a task',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          headers: {
            'X-Checksum': {
              schema: { type: 'string' },
              description: 'Data checksum, applicable for chunks only',
            },
            'X-Chunk-Size': {
              schema: { type: 'integer' },
              description: 'Decoded chunk size in bytes, applicable for chunks only',
            },
            'X-Updated-Date': {
              schema: { type: 'string', format: 'date-time' },
              description: 'Data update date, applicable for chunks only',
            },
          },
          description: 'Data of a specific type',
        },
        '206': {
          headers: {
            'X-Checksum': {
              schema: { type: 'string' },
              description: 'Data checksum, applicable for chunks only',
            },
            'X-Chunk-Size': {
              schema: { type: 'integer' },
              description: 'Decoded chunk size in bytes, applicable for chunks only',
            },
            'X-Updated-Date': {
              schema: { type: 'string', format: 'date-time' },
              description: 'Data update date, applicable for chunks only',
            },
          },
          description: 'Partial chunk data',
        },
        '416': {
          headers: {
            'X-Chunk-Size': {
              schema: { type: 'integer' },
              description: 'Decoded chunk size in bytes, applicable for chunks only',
            },
          },
          description: 'Requested range is not satisfiable',
        },
      },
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
          number: Type.Optional(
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
          quality: Type.Optional(
            Type.Union([Type.Literal('compressed'), Type.Literal('original')]),
          ),
          type: Type.Union([
            Type.Literal('chunk'),
            Type.Literal('context_image'),
            Type.Literal('frame'),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tasks/:id/data/',
    describeRoute({
      operationId: 'tasks_create_data',
      description:
        "Allows to upload data (images, video, etc.) to a task.\nSupports the TUS open file uploading protocol (https://tus.io/).\n\nSupports the following protocols:\n\n1. A single Data request\n\nand\n\n2.1. An Upload-Start request\n2.2.a. Regular TUS protocol requests (Upload-Length + Chunks)\n2.2.b. Upload-Multiple requests\n2.3. An Upload-Finish request\n\nRequests:\n- Data - POST, no extra headers or 'Upload-Start' + 'Upload-Finish' headers.\n  Contains data in the body.\n- Upload-Start - POST, has an 'Upload-Start' header. No body is expected.\n- Upload-Length - POST, has an 'Upload-Length' header (see the TUS specification)\n- Chunk - HEAD/PATCH (see the TUS specification). Sent to /data/<file id> endpoints.\n- Upload-Finish - POST, has an 'Upload-Finish' header. Can contain data in the body.\n- Upload-Multiple - POST, has an 'Upload-Multiple' header. Contains data in the body.\n\nThe 'Upload-Finish' request allows to specify the uploaded files should be ordered.\nThis may be needed if the files can be sent unordered. To state that the input files\nare sent ordered, pass an empty list of files in the 'upload_file_order' field.\nIf the files are sent unordered, the ordered file list is expected\nin the 'upload_file_order' field. It must be a list of string file paths,\nrelative to the dataset root.\n\nExample:\nfiles = [\n    \"cats/cat_1.jpg\",\n    \"dogs/dog2.jpg\",\n    \"image_3.png\",\n    ...\n]\n\nIndependently of the file declaration field used\n('client_files', 'server_files', etc.), when the 'predefined'\nsorting method is selected, the uploaded files will be ordered according\nto the '.jsonl' manifest file, if it is found in the list of files.\nFor archives (e.g. '.zip'), a manifest file ('*.jsonl') is required when using\nthe 'predefined' file ordering. Such file must be provided next to the archive\nin the list of files. Read more about manifest files here:\nhttps://docs.cvat.ai/docs/manual/advanced/dataset_manifest/\n\nAfter all data is sent, the operation status can be retrieved via\nthe `GET /api/requests/<rq_id>`, where **rq_id** is request ID returned for this request.\n\nOnce data is attached to a task, it cannot be detached or replaced.\n",
      summary: 'Attach data to a task',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '202': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(DataResponseSchema)),
            },
          },
          description: 'Request to attach a data to a task has been accepted',
        },
      },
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
      'header',
      toStandardSchemaV1(
        Type.Object({
          'upload-finish': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'upload-multiple': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'upload-start': Type.Optional(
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
    validator('json', toStandardSchemaV1(DataRequestSchema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            chunk_size: Type.Optional(
              Type.Union([
                Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 0,
                      () => 'must be >= 0',
                    ),
                    (value) => Number(value) <= 2147483647,
                    () => 'must be <= 2147483647',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                Type.Null(),
              ]),
            ),
            image_quality: Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
            start_frame: Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 0,
                    () => 'must be >= 0',
                  ),
                  (value) => Number(value) <= 2147483647,
                  () => 'must be <= 2147483647',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            stop_frame: Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 0,
                    () => 'must be >= 0',
                  ),
                  (value) => Number(value) <= 2147483647,
                  () => 'must be <= 2147483647',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            frame_filter: Type.Optional(
              Type.String({
                maxLength: 256,
                description: "Frame filter. The only supported syntax is: 'step=N'",
              }),
            ),
            client_files: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  '\nUploaded files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
                default: [],
              }),
            ),
            server_files: Type.Optional(
              Type.Array(Type.String({ minLength: 1, maxLength: 1024 }), {
                description:
                  '\nPaths to files from a file share mounted on the server, or from a cloud storage.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
                default: [],
              }),
            ),
            remote_files: Type.Optional(
              Type.Array(Type.String({ minLength: 1, maxLength: 1024 }), {
                description:
                  '\nDirect download URLs for files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
                default: [],
              }),
            ),
            use_zip_chunks: Type.Optional(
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
            server_files_exclude: Type.Optional(
              Type.Array(Type.String({ minLength: 1, maxLength: 1024 }), {
                description:
                  "Paths to files and directories from a file share mounted on the server, or from a cloud storage\nthat should be excluded from the directories specified in server_files.\nThis option cannot be used together with filename_pattern.\nThe server_files_exclude parameter cannot be used to exclude a part of dataset from an archive.\n\nExamples:\n\nExclude all files from subfolder 'sub/sub_1/sub_2'and single file 'sub/image.jpg' from specified folder:\nserver_files = ['sub/'], server_files_exclude = ['sub/sub_1/sub_2/', 'sub/image.jpg']\n\nExclude all cloud storage files with prefix 'sub' from the content of manifest file:\nserver_files = ['manifest.jsonl'], server_files_exclude = ['sub/']\n",
                default: [],
              }),
            ),
            cloud_storage_id: Type.Optional(
              Type.Union([
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                Type.Null(),
              ]),
            ),
            use_cache: Type.Optional(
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
            copy_data: Type.Optional(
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
            storage_method: Type.Optional(StorageMethodSchema),
            sorting_method: Type.Optional(SortingMethodSchema),
            filename_pattern: Type.Optional(
              Type.Union([
                Type.String({
                  minLength: 1,
                  description:
                    'A filename filter for cloud storage files\nlisted in the manifest. Supports fnmatch wildcards.\nRead more: https://docs.python.org/3/library/fnmatch.html\n',
                }),
                Type.Null(),
              ]),
            ),
            job_file_mapping: Type.Optional(
              Type.Array(Type.Array(Type.String({ minLength: 1, maxLength: 1024 })), {
                description:
                  '\nRepresents a file-to-job mapping.\nUseful to specify a custom job configuration during task creation.\nThis option is not compatible with most other job split-related options.\nFiles in the jobs must not overlap or repeat.\nJob file mapping files must be a subset of the input files.\nIf directories are specified in server_files, all files obtained by recursive search\nin the specified directories will be used as input files.\nIn case of missing items in the input files, an error will be raised.\n\nExample:\n[\n\n    ["file1.jpg", "file2.jpg"], # job #1 files\n    ["file3.png"], # job #2 files\n    ["file4.jpg", "file5.png", "file6.bmp"], # job #3 files\n]\n',
                writeOnly: true,
              }),
            ),
            upload_file_order: Type.Optional(
              Type.Array(Type.String({ minLength: 1, maxLength: 1024 }), {
                description:
                  'Allows to specify file order for client_file uploads.\nOnly valid with the "predefined" sorting method selected.\n\nTo state that the input files are sent in the correct order,\npass an empty list.\n\nIf you want to send files in an arbitrary order\nand reorder them afterwards on the server,\npass the list of file names in the required order.\n',
                writeOnly: true,
              }),
            ),
            validation_params: Type.Optional(
              Type.Union([
                Type.Object({
                  mode: ValidationModeSchema,
                  frame_selection_method: Type.Optional(FrameSelectionMethodSchema),
                  random_seed: Type.Optional(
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
                  frames: Type.Optional(
                    Type.Array(Type.String({ minLength: 1, maxLength: 1024 }), {
                      description:
                        'The list of file names to be included in the validation set.\nApplicable only to the "manual" frame selection method.\nCan only be used for images.\n',
                      writeOnly: true,
                    }),
                  ),
                  frame_count: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 1,
                        () => 'must be >= 1',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  frame_share: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  frames_per_job_count: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 1,
                        () => 'must be >= 1',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                  frames_per_job_share: Type.Optional(
                    Codec(
                      Type.Refine(
                        Type.String({
                          pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                        }),
                        (value) => Number.isFinite(Number(value)),
                        () => 'must be a finite number',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ),
                }),
                Type.Null(),
              ]),
            ),
          },
          {
            description:
              'Read more about parameters here:\nhttps://docs.cvat.ai/docs/manual/basics/create-annotation-task/#advanced-configuration',
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks/:id/data/meta',
    describeRoute({
      operationId: 'tasks_retrieve_data_meta',
      summary: 'Get metainformation for media files in a task',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(DataMetaReadSchema)),
            },
          },
          description: '',
        },
      },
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
    '/api/tasks/:id/data/meta',
    describeRoute({
      operationId: 'tasks_partial_update_data_meta',
      summary: 'Update metainformation for media files in a task',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(DataMetaReadSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', toStandardSchemaV1(PatchedDataMetaWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tasks/:id/dataset/export',
    describeRoute({
      operationId: 'tasks_create_dataset_export',
      description:
        'The request `POST /api/<projects|tasks|jobs>/id/dataset/export` will initialize\na background process to export a dataset. To check status of the process\nplease, use `GET /api/requests/<rq_id>` where **rq_id** is request ID returned in the response for this endpoint.\n',
      summary: 'Initialize process to export resource as a dataset in a specific format',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '202': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(RqIdSchema)) },
          },
          description: 'Exporting has been started',
        },
        '405': { description: 'Format is not available' },
        '409': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(RqIdSchema)) },
          },
          description: 'Exporting is already in progress',
        },
      },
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
          cloud_storage_id: Type.Optional(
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
          filename: Type.Optional(Type.String()),
          format: Type.String(),
          location: Type.Optional(
            Type.Union([Type.Literal('cloud_storage'), Type.Literal('local')]),
          ),
          save_images: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks/:id/preview',
    describeRoute({
      operationId: 'tasks_retrieve_preview',
      summary: 'Get a preview image for a task',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': { description: 'Task image preview' },
        '204': {
          description:
            'No media-derived preview is available. The client should render a placeholder image. Only returned when the request opts in via `Prefer: handling=empty`.',
        },
        '404': { description: 'Task image preview not found' },
      },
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
    validator('header', toStandardSchemaV1(Type.Object({ prefer: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tasks/:id/status',
    describeRoute({
      operationId: 'tasks_retrieve_status',
      description:
        'This method is deprecated and will be removed in one of the next releases. To check status of task creation, use new common API for managing background operations: GET /api/requests/?action=create&task_id=<task_id>',
      summary: 'Get the creation status of a task',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      deprecated: true,
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(RqStatusSchema)) },
          },
          description: '',
        },
      },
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
    '/api/tasks/:id/validation_layout',
    describeRoute({
      operationId: 'tasks_retrieve_validation_layout',
      summary: 'Allows getting current validation configuration',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(TaskValidationLayoutReadSchema)),
            },
          },
          description: '',
        },
      },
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
    '/api/tasks/:id/validation_layout',
    describeRoute({
      operationId: 'tasks_partial_update_validation_layout',
      description:
        "\nWARNING: this operation is not protected from race conditions.\nIt's up to the user to ensure no parallel calls to this operation happen.\nIt affects image access, including exports with images, backups, chunk downloading etc.\n",
      summary: 'Allows updating current validation configuration',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(TaskValidationLayoutReadSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', toStandardSchemaV1(PatchedTaskValidationLayoutWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/tasks/backup/',
    describeRoute({
      operationId: 'tasks_create_backup',
      description:
        '\nThe backup import process is as follows:\n\nThe first request POST /api/tasks/backup creates a background job on the server\nin which the process of a task creating from an uploaded backup is carried out.\n\nTo check the status of the import process, use GET /api/requests/rq_id,\nwhere rq_id is the request ID obtained from the response to the previous request.\n\nOnce the import completes successfully, the response will contain the ID\nof the newly created task in the result_id field.\n',
      summary: 'Recreate a task from a backup',
      tags: ['tasks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '202': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(RqIdSchema)) },
          },
          description: 'Import of the backup file has started',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cloud_storage_id: Type.Optional(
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
          filename: Type.Optional(Type.String()),
          location: Type.Optional(
            Type.Union([Type.Literal('cloud_storage'), Type.Literal('local')], {
              default: 'local',
            }),
          ),
          org: Type.Optional(Type.String()),
          org_id: Type.Optional(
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-organization': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(TaskFileRequestSchema)),
    validator('form', toStandardSchemaV1(TaskFileRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users',
    describeRoute({
      operationId: 'users_list',
      summary: 'List users',
      tags: ['users'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(PaginatedMetaUserListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.String()),
          first_name: Type.Optional(Type.String()),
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
          last_name: Type.Optional(Type.String()),
          org: Type.Optional(Type.String()),
          org_id: Type.Optional(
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
          page_size: Type.Optional(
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
          search: Type.Optional(Type.String()),
          sort: Type.Optional(Type.String()),
          username: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-organization': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:id',
    describeRoute({
      operationId: 'users_retrieve',
      summary: 'Get user details',
      tags: ['users'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(MetaUserSchema)) },
          },
          description: '',
        },
      },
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
          org: Type.Optional(Type.String()),
          org_id: Type.Optional(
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-organization': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:id',
    describeRoute({
      operationId: 'users_destroy',
      summary: 'Delete a user',
      tags: ['users'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'The user has been deleted' } },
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
    '/api/users/:id',
    describeRoute({
      operationId: 'users_partial_update',
      summary: 'Update a user',
      tags: ['users'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(MetaUserSchema)) },
          },
          description: '',
        },
      },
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
    validator('json', toStandardSchemaV1(PatchedUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/self',
    describeRoute({
      operationId: 'users_retrieve_self',
      description: 'Method returns an instance of a user who is currently authenticated',
      summary: 'Get details of the current user',
      tags: ['users'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(MetaUserSchema)) },
          },
          description: '',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webhooks',
    describeRoute({
      operationId: 'webhooks_list',
      summary: 'List webhooks',
      tags: ['webhooks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(PaginatedWebhookReadListSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.String()),
          org: Type.Optional(Type.String()),
          org_id: Type.Optional(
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
          owner: Type.Optional(Type.String()),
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
          page_size: Type.Optional(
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
          project_id: Type.Optional(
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
          search: Type.Optional(Type.String()),
          sort: Type.Optional(Type.String()),
          target_url: Type.Optional(Type.String()),
          type: Type.Optional(
            Type.Union([
              Type.Literal('organization'),
              Type.Literal('project'),
              Type.Literal('server'),
            ]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-organization': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webhooks',
    describeRoute({
      operationId: 'webhooks_create',
      summary: 'Create a webhook',
      tags: ['webhooks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '201': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(WebhookReadSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          org: Type.Optional(Type.String()),
          org_id: Type.Optional(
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-organization': Type.Optional(Type.String()) })),
    ),
    validator('json', toStandardSchemaV1(WebhookWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webhooks/:id',
    describeRoute({
      operationId: 'webhooks_retrieve',
      summary: 'Get webhook details',
      tags: ['webhooks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(WebhookReadSchema)),
            },
          },
          description: '',
        },
      },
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
  .put(
    '/api/webhooks/:id',
    describeRoute({
      operationId: 'webhooks_update',
      summary: 'Replace a webhook',
      tags: ['webhooks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(WebhookReadSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', toStandardSchemaV1(WebhookWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/webhooks/:id',
    describeRoute({
      operationId: 'webhooks_destroy',
      summary: 'Delete a webhook',
      tags: ['webhooks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '204': { description: 'The webhook has been deleted' } },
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
    '/api/webhooks/:id',
    describeRoute({
      operationId: 'webhooks_partial_update',
      summary: 'Update a webhook',
      tags: ['webhooks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(WebhookReadSchema)),
            },
          },
          description: '',
        },
      },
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
    validator('json', toStandardSchemaV1(PatchedWebhookWriteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webhooks/:id/deliveries',
    describeRoute({
      operationId: 'webhooks_list_deliveries',
      summary: 'List deliveries for a webhook',
      tags: ['webhooks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(PaginatedWebhookDeliveryReadListSchema)),
            },
          },
          description: '',
        },
      },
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
          page_size: Type.Optional(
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
    '/api/webhooks/:id/deliveries/:delivery_id',
    describeRoute({
      operationId: 'webhooks_retrieve_deliveries',
      summary: 'Get details of a webhook delivery',
      tags: ['webhooks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(WebhookDeliveryReadSchema)),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          delivery_id: Type.String({ pattern: '^\\d+$' }),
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
    '/api/webhooks/:id/deliveries/:delivery_id/redelivery',
    describeRoute({
      operationId: 'webhooks_create_deliveries_redelivery',
      summary: 'Redeliver a webhook delivery',
      tags: ['webhooks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: { '200': { description: 'No response body' } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          delivery_id: Type.String({ pattern: '^\\d+$' }),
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
    '/api/webhooks/:id/ping',
    describeRoute({
      operationId: 'webhooks_create_ping',
      summary: 'Send a ping webhook',
      tags: ['webhooks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': {
              schema: resolver(toStandardSchemaV1(WebhookDeliveryReadSchema)),
            },
          },
          description: '',
        },
      },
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
    '/api/webhooks/events',
    describeRoute({
      operationId: 'webhooks_retrieve_events',
      summary: 'List available webhook events',
      tags: ['webhooks'],
      security: [
        { tokenAuth: [] },
        { accessTokenAuth: [] },
        { sessionAuth: [], csrfAuth: [], csrfHeaderAuth: [] },
        { basicAuth: [] },
      ],
      responses: {
        '200': {
          content: {
            'application/vnd.cvat+json': { schema: resolver(toStandardSchemaV1(EventsSchema)) },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal('all'),
                Type.Literal('organization'),
                Type.Literal('project'),
                Type.Literal('server'),
              ],
              { default: 'all' },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
