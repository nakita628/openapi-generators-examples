import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AboutSchema,
  AcceptInvitationReadSchema,
  AccessTokenReadSchema,
  AccessTokenWriteRequestSchema,
  AnnotationFileRequestSchema,
  AnnotationGuideReadSchema,
  AnnotationGuideWriteRequestSchema,
  AssetReadSchema,
  BasicUserRequestSchema,
  ClientEventsSchema,
  ClientEventsRequestSchema,
  CloudStorageContentSchema,
  CloudStorageReadSchema,
  CloudStorageWriteRequestSchema,
  CommentReadSchema,
  CommentWriteRequestSchema,
  ConsensusMergeCreateRequestSchema,
  ConsensusSettingsSchema,
  CredentialsTypeEnumSchema,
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
  ProviderTypeEnumSchema,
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
          content: { 'application/vnd.cvat+json': { schema: resolver(AssetReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'form',
      type({
        guide_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        file: 'File',
      }),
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
    validator('param', type({ uuid: 'string.uuid' })),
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
    validator('param', type({ uuid: 'string.uuid' })),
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
            'application/vnd.cvat+json': { schema: resolver(PaginatedAccessTokenReadListSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      type({
        'filter?': 'string',
        'name?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'read_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search?': 'string',
        'sort?': 'string',
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(AccessTokenReadSchema) } },
          description: '',
        },
      },
    }),
    validator('json', AccessTokenWriteRequestSchema),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(AccessTokenReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(AccessTokenReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', PatchedAccessTokenWriteRequestSchema),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(AccessTokenReadSchema) } },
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
          content: { 'application/vnd.cvat+json': { schema: resolver(TokenSchema) } },
          description: '',
        },
      },
    }),
    validator('json', LoginSerializerExRequestSchema),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(RestAuthDetailSchema) } },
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
          content: { 'application/vnd.cvat+json': { schema: resolver(RestAuthDetailSchema) } },
          description: '',
        },
      },
    }),
    validator('json', PasswordChangeRequestSchema),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(RestAuthDetailSchema) } },
          description: '',
        },
      },
    }),
    validator('json', PasswordResetSerializerExRequestSchema),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(RestAuthDetailSchema) } },
          description: '',
        },
      },
    }),
    validator('json', PasswordResetConfirmRequestSchema),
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
            'application/vnd.cvat+json': { schema: resolver(RegisterSerializerExSchema) },
          },
          description: '',
        },
      },
    }),
    validator('json', RegisterSerializerExRequestSchema),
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
            'application/vnd.cvat+json': { schema: resolver(PaginatedCloudStorageReadListSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      type({
        'credentials_type?':
          "'KEY_SECRET_KEY_PAIR' | 'ACCOUNT_NAME_TOKEN_PAIR' | 'KEY_FILE_PATH' | 'ANONYMOUS_ACCESS' | 'CONNECTION_STRING'",
        'filter?': 'string',
        'name?': 'string',
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'owner?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'provider_type?': "'AWS_S3_BUCKET' | 'AZURE_CONTAINER' | 'GOOGLE_CLOUD_STORAGE'",
        'resource?': 'string',
        'search?': 'string',
        'sort?': 'string',
      }),
    ),
    validator('header', type({ 'x-organization?': 'string' })),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(CloudStorageReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'query',
      type({
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-organization?': 'string' })),
    validator('json', CloudStorageWriteRequestSchema),
    validator(
      'form',
      type({
        provider_type: ProviderTypeEnumSchema,
        resource: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 222 || ctx.mustBe('at most 222 characters')),
        display_name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        'owner?': BasicUserRequestSchema,
        credentials_type: CredentialsTypeEnumSchema,
        'session_token?': type('string').narrow(
          (data, ctx) => [...data].length <= 440 || ctx.mustBe('at most 440 characters'),
        ),
        'account_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'),
        ),
        'key?': type('string').narrow(
          (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
        ),
        'secret_key?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'connection_string?': type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
        'key_file?': 'File',
        'specific_attributes?': type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
        'description?': 'string',
        'manifests?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              ),
          ).array(),
        ),
      }),
    ),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(CloudStorageReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(CloudStorageReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', PatchedCloudStorageWriteRequestSchema),
    validator(
      'form',
      type({
        'provider_type?': ProviderTypeEnumSchema,
        'resource?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 222 || ctx.mustBe('at most 222 characters')),
        'display_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        'owner?': BasicUserRequestSchema,
        'credentials_type?': CredentialsTypeEnumSchema,
        'session_token?': type('string').narrow(
          (data, ctx) => [...data].length <= 440 || ctx.mustBe('at most 440 characters'),
        ),
        'account_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'),
        ),
        'key?': type('string').narrow(
          (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
        ),
        'secret_key?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'connection_string?': type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
        'key_file?': 'File',
        'specific_attributes?': type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
        'description?': 'string',
        'manifests?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              ),
          ).array(),
        ),
      }),
    ),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(type('string')) } },
          description: 'Cloud Storage actions (GET | PUT | DELETE)',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(CloudStorageContentSchema) } },
          description: 'A manifest content',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'manifest_path?': 'string',
        'next_token?': 'string',
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'prefix?': 'string',
      }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
              schema: resolver(type("'AVAILABLE' | 'NOT_FOUND' | 'FORBIDDEN'")),
            },
          },
          description: 'Cloud Storage Status',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
            'application/vnd.cvat+json': { schema: resolver(PaginatedCommentReadListSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      type({
        'filter?': 'string',
        'frame_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'issue_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'job_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'owner?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'sort?': 'string',
      }),
    ),
    validator('header', type({ 'x-organization?': 'string' })),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(CommentReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'query',
      type({
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-organization?': 'string' })),
    validator('json', CommentWriteRequestSchema),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(CommentReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(CommentReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', PatchedCommentWriteRequestSchema),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(RqIdSchema) } },
          description:
            'A consensus merge request has been enqueued, the request id is returned.\nThe request status can be checked by using common requests API: GET /api/requests/<rq_id>\n',
        },
        '400': { description: 'Invalid or failed request, check the response data for details' },
      },
    }),
    validator('json', ConsensusMergeCreateRequestSchema),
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
            'application/vnd.cvat+json': { schema: resolver(PaginatedConsensusSettingsListSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      type({
        'filter?': 'string',
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'string',
        'task_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-organization?': 'string' })),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(ConsensusSettingsSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(ConsensusSettingsSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', PatchedConsensusSettingsRequestSchema),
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
      type({
        'action?': "'download'",
        'filename?': 'string',
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'job_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'project_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'query_id?': 'string',
        'task_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'user_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(ClientEventsSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'query',
      type({
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-organization?': 'string' })),
    validator('json', ClientEventsRequestSchema),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(RqIdSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'query',
      type({
        'cloud_storage_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filename?': 'string',
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'job_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'location?': "'cloud_storage' | 'local'",
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'project_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'task_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'user_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
            'application/vnd.cvat+json': { schema: resolver(PaginatedUserGrowthDataListSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      type({
        'filter?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'string',
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(UserGrowthDataSchema) } },
          description: '',
        },
      },
    }),
    validator('param', type({ id: 'string' })),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(UserGrowthDataSchema) } },
          description: '',
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', PatchedUserGrowthDataRequestSchema),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(AnnotationGuideReadSchema) } },
          description: '',
        },
      },
    }),
    validator('json', AnnotationGuideWriteRequestSchema),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(AnnotationGuideReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(AnnotationGuideReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', PatchedAnnotationGuideWriteRequestSchema),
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
            'application/vnd.cvat+json': { schema: resolver(PaginatedInvitationReadListSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      type({
        'accepted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filter?': 'string',
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'owner?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'sort?': 'string',
        'user_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-organization?': 'string' })),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(InvitationReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'query',
      type({
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-organization?': 'string' })),
    validator('json', InvitationWriteRequestSchema),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(InvitationReadSchema) } },
          description: '',
        },
      },
    }),
    validator('param', type({ key: 'string' })),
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
    validator('param', type({ key: 'string' })),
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
            'application/vnd.cvat+json': { schema: resolver(AcceptInvitationReadSchema) },
          },
          description: 'The invitation is accepted',
        },
        '400': { description: 'The invitation is expired or already accepted' },
      },
    }),
    validator('param', type({ key: 'string' })),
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
    validator('param', type({ key: 'string' })),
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
    validator('param', type({ key: 'string' })),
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
            'application/vnd.cvat+json': { schema: resolver(PaginatedIssueReadListSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      type({
        'assignee?': 'string',
        'filter?': 'string',
        'frame_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'job_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'owner?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'resolved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search?': 'string',
        'sort?': 'string',
        'task_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-organization?': 'string' })),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(IssueReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'query',
      type({
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-organization?': 'string' })),
    validator('json', IssueWriteRequestSchema),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(IssueReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(IssueReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', PatchedIssueWriteRequestSchema),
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
            'application/vnd.cvat+json': { schema: resolver(PaginatedJobReadListSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      type({
        'assignee?': 'string',
        'dimension?': "'1d' | '2d' | '3d'",
        'filter?': 'string',
        'media_type?': "'image' | 'point_cloud' | 'audio'",
        'mode?': "'annotation' | 'interpolation'",
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'parent_job_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'project_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'project_name?': 'string',
        'search?': 'string',
        'sort?': 'string',
        'stage?': "'annotation' | 'validation' | 'acceptance'",
        'state?': "'new' | 'in progress' | 'completed' | 'rejected'",
        'task_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'task_name?': 'string',
        'type?': "'annotation' | 'ground_truth' | 'replica'",
      }),
    ),
    validator('header', type({ 'x-organization?': 'string' })),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(JobReadSchema) } },
          description: '',
        },
      },
    }),
    validator('json', JobWriteRequestSchema),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(JobReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(JobReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', PatchedJobWriteRequestSchema),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(LabeledDataSchema) } },
          description: '',
        },
        '410': { description: 'API endpoint no longer handles dataset exporting process' },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'action?': 'string',
        'cloud_storage_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filename?': 'string',
        'format?': 'string',
        'location?': "'cloud_storage' | 'local'",
      }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', LabeledDataRequestSchema),
    validator(
      'form',
      type({
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              label_id: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'group?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).or('null'),
              ),
              'source?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              frame: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'attributes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    spec_id: type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    value: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  }),
                ).array(),
              ),
            }),
          ).array(),
        ),
        'shapes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              type: ShapeTypeSchema,
              'occluded?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'outside?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'z_order?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              'rotation?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= 0 & number <= 360'),
              'points?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                ).array(),
              ),
              'id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              label_id: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'group?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).or('null'),
              ),
              'source?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              frame: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'attributes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    spec_id: type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    value: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  }),
                ).array(),
              ),
              'score?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= 0 & number <= 1'),
              'elements?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    type: ShapeTypeSchema,
                    'occluded?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'outside?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'z_order?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    'rotation?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .to('number >= 0 & number <= 360'),
                    'points?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                            ? Number(data)
                            : Number.NaN
                          return Number.isFinite(value) ? value : ctx.error('a number')
                        }),
                      ).array(),
                    ),
                    'id?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                      ).or('null'),
                    ),
                    label_id: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                    'group?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          })
                          .to('number.integer >= 0'),
                      ).or('null'),
                    ),
                    'source?': type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    frame: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                    'attributes?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          spec_id: type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                          value: type('string').narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          ),
                        }),
                      ).array(),
                    ),
                    'score?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .to('number >= 0 & number <= 1'),
                  }),
                ).array(),
              ),
            }),
          ).array(),
        ),
        'tracks?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              label_id: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'group?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).or('null'),
              ),
              'source?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              frame: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'attributes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    spec_id: type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    value: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  }),
                ).array(),
              ),
              shapes: type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    type: ShapeTypeSchema,
                    'occluded?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'outside?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'z_order?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    'rotation?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .to('number >= 0 & number <= 360'),
                    'points?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                            ? Number(data)
                            : Number.NaN
                          return Number.isFinite(value) ? value : ctx.error('a number')
                        }),
                      ).array(),
                    ),
                    'attributes?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          spec_id: type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                          value: type('string').narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          ),
                        }),
                      ).array(),
                    ),
                    'id?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                      ).or('null'),
                    ),
                    frame: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                  }),
                ).array(),
              ),
              'elements?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    'id?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                      ).or('null'),
                    ),
                    label_id: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                    'group?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          })
                          .to('number.integer >= 0'),
                      ).or('null'),
                    ),
                    'source?': type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    frame: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                    'attributes?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          spec_id: type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                          value: type('string').narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          ),
                        }),
                      ).array(),
                    ),
                    shapes: type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          type: ShapeTypeSchema,
                          'occluded?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'outside?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'z_order?': type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                          'rotation?': type('string')
                            .pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                data,
                              )
                                ? Number(data)
                                : Number.NaN
                              return Number.isFinite(value) ? value : ctx.error('a number')
                            })
                            .to('number >= 0 & number <= 360'),
                          'points?': type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type('string').pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                  data,
                                )
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isFinite(value) ? value : ctx.error('a number')
                              }),
                            ).array(),
                          ),
                          'attributes?': type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type({
                                spec_id: type('string').pipe((data, ctx) => {
                                  const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                    ? Number(data)
                                    : Number.NaN
                                  return Number.isSafeInteger(value)
                                    ? value
                                    : ctx.error('an integer')
                                }),
                                value: type('string').narrow(
                                  (data, ctx) =>
                                    [...data].length <= 4096 ||
                                    ctx.mustBe('at most 4096 characters'),
                                ),
                              }),
                            ).array(),
                          ),
                          'id?': type('unknown').pipe(
                            (data) => (data === 'null' ? null : data),
                            type(
                              type('string').pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                              }),
                            ).or('null'),
                          ),
                          frame: type('string')
                            .pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                ? Number(data)
                                : Number.NaN
                              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                            })
                            .to('number.integer >= 0'),
                        }),
                      ).array(),
                    ),
                  }),
                ).array(),
              ),
            }),
          ).array(),
        ),
        'intervals?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              label_id: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'group?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).or('null'),
              ),
              'source?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'attributes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    spec_id: type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    value: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  }),
                ).array(),
              ),
              'score?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= 0 & number <= 1'),
              start: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0')
                .describe('Must be within the task frame bounds.'),
              stop: type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                )
                  .or('null')
                  .describe('Exclusive interval end. May be one greater than the task stop frame.'),
              ),
            }),
          ).array(),
        ),
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(RqIdSchema) } },
          description: 'Uploading has been started',
        },
        '405': { description: 'Format is not available' },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'cloud_storage_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filename?': 'string',
        'format?': 'string',
        'import_mode?': "'append' | 'replace'",
        'location?': "'cloud_storage' | 'local'",
        'use_default_location?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    validator('json', AnnotationFileRequestSchema),
    validator('form', AnnotationFileRequestSchema),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ action: "'create' | 'delete' | 'update'" })),
    validator('json', PatchedLabeledDataRequestSchema),
    validator(
      'form',
      type({
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              label_id: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'group?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).or('null'),
              ),
              'source?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              frame: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'attributes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    spec_id: type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    value: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  }),
                ).array(),
              ),
            }),
          ).array(),
        ),
        'shapes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              type: ShapeTypeSchema,
              'occluded?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'outside?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'z_order?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              'rotation?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= 0 & number <= 360'),
              'points?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                ).array(),
              ),
              'id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              label_id: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'group?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).or('null'),
              ),
              'source?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              frame: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'attributes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    spec_id: type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    value: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  }),
                ).array(),
              ),
              'score?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= 0 & number <= 1'),
              'elements?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    type: ShapeTypeSchema,
                    'occluded?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'outside?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'z_order?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    'rotation?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .to('number >= 0 & number <= 360'),
                    'points?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                            ? Number(data)
                            : Number.NaN
                          return Number.isFinite(value) ? value : ctx.error('a number')
                        }),
                      ).array(),
                    ),
                    'id?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                      ).or('null'),
                    ),
                    label_id: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                    'group?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          })
                          .to('number.integer >= 0'),
                      ).or('null'),
                    ),
                    'source?': type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    frame: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                    'attributes?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          spec_id: type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                          value: type('string').narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          ),
                        }),
                      ).array(),
                    ),
                    'score?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .to('number >= 0 & number <= 1'),
                  }),
                ).array(),
              ),
            }),
          ).array(),
        ),
        'tracks?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              label_id: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'group?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).or('null'),
              ),
              'source?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              frame: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'attributes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    spec_id: type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    value: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  }),
                ).array(),
              ),
              shapes: type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    type: ShapeTypeSchema,
                    'occluded?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'outside?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'z_order?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    'rotation?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .to('number >= 0 & number <= 360'),
                    'points?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                            ? Number(data)
                            : Number.NaN
                          return Number.isFinite(value) ? value : ctx.error('a number')
                        }),
                      ).array(),
                    ),
                    'attributes?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          spec_id: type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                          value: type('string').narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          ),
                        }),
                      ).array(),
                    ),
                    'id?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                      ).or('null'),
                    ),
                    frame: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                  }),
                ).array(),
              ),
              'elements?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    'id?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                      ).or('null'),
                    ),
                    label_id: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                    'group?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          })
                          .to('number.integer >= 0'),
                      ).or('null'),
                    ),
                    'source?': type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    frame: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                    'attributes?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          spec_id: type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                          value: type('string').narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          ),
                        }),
                      ).array(),
                    ),
                    shapes: type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          type: ShapeTypeSchema,
                          'occluded?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'outside?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'z_order?': type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                          'rotation?': type('string')
                            .pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                data,
                              )
                                ? Number(data)
                                : Number.NaN
                              return Number.isFinite(value) ? value : ctx.error('a number')
                            })
                            .to('number >= 0 & number <= 360'),
                          'points?': type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type('string').pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                  data,
                                )
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isFinite(value) ? value : ctx.error('a number')
                              }),
                            ).array(),
                          ),
                          'attributes?': type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type({
                                spec_id: type('string').pipe((data, ctx) => {
                                  const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                    ? Number(data)
                                    : Number.NaN
                                  return Number.isSafeInteger(value)
                                    ? value
                                    : ctx.error('an integer')
                                }),
                                value: type('string').narrow(
                                  (data, ctx) =>
                                    [...data].length <= 4096 ||
                                    ctx.mustBe('at most 4096 characters'),
                                ),
                              }),
                            ).array(),
                          ),
                          'id?': type('unknown').pipe(
                            (data) => (data === 'null' ? null : data),
                            type(
                              type('string').pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                              }),
                            ).or('null'),
                          ),
                          frame: type('string')
                            .pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                ? Number(data)
                                : Number.NaN
                              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                            })
                            .to('number.integer >= 0'),
                        }),
                      ).array(),
                    ),
                  }),
                ).array(),
              ),
            }),
          ).array(),
        ),
        'intervals?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              label_id: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'group?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).or('null'),
              ),
              'source?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'attributes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    spec_id: type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    value: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  }),
                ).array(),
              ),
              'score?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= 0 & number <= 1'),
              start: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0')
                .describe('Must be within the task frame bounds.'),
              stop: type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                )
                  .or('null')
                  .describe('Exclusive interval end. May be one greater than the task stop frame.'),
              ),
            }),
          ).array(),
        ),
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(type('File')) } },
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
          content: { 'application/vnd.cvat+json': { schema: resolver(type('File')) } },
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'index?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'number?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'quality?': "'compressed' | 'original'",
        type: "'chunk' | 'context_image' | 'frame'",
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(DataMetaReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(DataMetaReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', PatchedJobDataMetaWriteRequestSchema),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(RqIdSchema) } },
          description: 'Exporting has been started',
        },
        '405': { description: 'Format is not available' },
        '409': {
          content: { 'application/vnd.cvat+json': { schema: resolver(RqIdSchema) } },
          description: 'Exporting is already in progress',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'cloud_storage_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filename?': 'string',
        format: 'string',
        'location?': "'cloud_storage' | 'local'",
        'save_images?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'prefer?': 'string' })),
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
            'application/vnd.cvat+json': { schema: resolver(JobValidationLayoutReadSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
            'application/vnd.cvat+json': { schema: resolver(JobValidationLayoutReadSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', PatchedJobValidationLayoutWriteRequestSchema),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(PaginatedLabelListSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'query',
      type({
        'color?': 'string',
        'filter?': 'string',
        'job_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': 'string',
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'parent?': 'string',
        'parent_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'project_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'sort?': 'string',
        'task_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'type?':
          "'any' | 'cuboid' | 'ellipse' | 'mask' | 'points' | 'polygon' | 'polyline' | 'rectangle' | 'skeleton' | 'interval' | 'tag'",
      }),
    ),
    validator('header', type({ 'x-organization?': 'string' })),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(LabelSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(LabelSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', PatchedLabelRequestSchema),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(type({})) } },
          description: 'Information about the function',
        },
      },
    }),
    validator('param', type({ func_id: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/) })),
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
    validator('param', type({ func_id: type('string').and(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/) })),
    validator('json', OnlineFunctionCallRequestSchema),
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
            'application/vnd.cvat+json': { schema: resolver(type(FunctionCallSchema).array()) },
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
          content: { 'application/vnd.cvat+json': { schema: resolver(FunctionCallSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'query',
      type({
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-organization?': 'string' })),
    validator('json', FunctionCallRequestSchema),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(FunctionCallSchema) } },
          description: '',
        },
      },
    }),
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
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
            'application/vnd.cvat+json': { schema: resolver(PaginatedMembershipReadListSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      type({
        'filter?': 'string',
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'role?': "'worker' | 'supervisor' | 'maintainer' | 'owner'",
        'search?': 'string',
        'sort?': 'string',
        'user?': 'string',
      }),
    ),
    validator('header', type({ 'x-organization?': 'string' })),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(MembershipReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(MembershipReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', PatchedMembershipWriteRequestSchema),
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
            'application/vnd.cvat+json': { schema: resolver(PaginatedOrganizationReadListSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      type({
        'filter?': 'string',
        'name?': 'string',
        'owner?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'slug?': 'string',
        'sort?': 'string',
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(OrganizationReadSchema) } },
          description: '',
        },
      },
    }),
    validator('json', OrganizationWriteRequestSchema),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(OrganizationReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(OrganizationReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', PatchedOrganizationWriteRequestSchema),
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
            'application/vnd.cvat+json': { schema: resolver(PaginatedProjectReadListSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      type({
        'assignee?': 'string',
        'filter?': 'string',
        'name?': 'string',
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'owner?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'sort?': 'string',
        'status?': "'annotation' | 'validation' | 'completed'",
      }),
    ),
    validator('header', type({ 'x-organization?': 'string' })),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(ProjectReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'query',
      type({
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-organization?': 'string' })),
    validator('json', ProjectWriteRequestSchema),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(ProjectReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(ProjectReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', PatchedProjectWriteRequestSchema),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(RqIdSchema) } },
          description: 'Creating a backup file has been started',
        },
        '400': { description: 'Wrong query parameters were passed' },
        '409': {
          content: { 'application/vnd.cvat+json': { schema: resolver(RqIdSchema) } },
          description: 'The backup process has already been initiated and is not yet finished',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'cloud_storage_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filename?': 'string',
        'lightweight?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'location?': "'cloud_storage' | 'local'",
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(RqIdSchema) } },
          description: 'Importing has been started',
        },
        '400': { description: 'Failed to import dataset' },
        '405': { description: 'Format is not available' },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'cloud_storage_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filename?': 'string',
        'format?': 'string',
        'location?': "'cloud_storage' | 'local'",
      }),
    ),
    validator('json', DatasetFileRequestSchema),
    validator('form', DatasetFileRequestSchema),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(RqIdSchema) } },
          description: 'Exporting has been started',
        },
        '405': { description: 'Format is not available' },
        '409': {
          content: { 'application/vnd.cvat+json': { schema: resolver(RqIdSchema) } },
          description: 'Exporting is already in progress',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'cloud_storage_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filename?': 'string',
        format: 'string',
        'location?': "'cloud_storage' | 'local'",
        'save_images?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'prefer?': 'string' })),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(RqIdSchema) } },
          description: 'Import of the backup file has started',
        },
      },
    }),
    validator(
      'query',
      type({
        'cloud_storage_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filename?': 'string',
        'location?': "'cloud_storage' | 'local'",
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-organization?': 'string' })),
    validator('json', ProjectFileRequestSchema),
    validator('form', ProjectFileRequestSchema),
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
              schema: resolver(PaginatedAnnotationConflictListSchema),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      type({
        'filter?': 'string',
        'frame?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'job_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'project_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'report_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'severity?': "'error'",
        'sort?': 'string',
        'task_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'type?':
          "'missing_annotation' | 'extra_annotation' | 'mismatching_label' | 'mismatching_direction' | 'mismatching_attributes' | 'mismatching_groups' | 'covered_annotation'",
      }),
    ),
    validator('header', type({ 'x-organization?': 'string' })),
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
            'application/vnd.cvat+json': { schema: resolver(PaginatedQualityReportListSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      type({
        'filter?': 'string',
        'include_legacy?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'job_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'parent_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'project_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'string',
        'target?': "'job' | 'project' | 'task'",
        'task_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-organization?': 'string' })),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(QualityReportSchema) } },
          description: '',
        },
        '202': {
          content: { 'application/vnd.cvat+json': { schema: resolver(RqIdSchema) } },
          description:
            'A quality report request has been enqueued, the request id is returned.\nThe request status can be checked at this endpoint by passing the rq_id\nas the query parameter. If the request id is specified, this response\nmeans the quality report request is queued or is being processed.\n',
        },
        '400': { description: 'Invalid or failed request, check the response data for details' },
      },
    }),
    validator('query', type({ 'rq_id?': 'string' })),
    validator('json', QualityReportCreateRequestSchema),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(QualityReportSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(type('File')) } },
          description: 'ZIP archive with per-requirement confusion matrices',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
            'application/json': { schema: resolver(QualityReportConfusionMatrixSchema) },
            'text/csv': { schema: resolver(type('File')) },
          },
          description: 'JSON confusion matrix for the requested quality requirement',
        },
        '404': { description: 'Requirement confusion matrix was not found' },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'format?': "'csv' | 'json'",
        requirement: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(type('File')) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ 'format?': "'json'" })),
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
            'application/vnd.cvat+json': { schema: resolver(PaginatedQualitySettingsListSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      type({
        'filter?': 'string',
        'inherit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'parent_type?': "'project' | 'task'",
        'project_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'string',
        'task_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-organization?': 'string' })),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(QualitySettingsSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(QualitySettingsSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', QualitySettingsRequestSchema),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(QualitySettingsSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', PatchedQualitySettingsRequestSchema),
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
              schema: resolver(PaginatedQualityRequirementListItemListSchema),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      type({
        'annotation_type?':
          "'tag' | 'rectangle' | 'skeleton' | 'skeleton_keypoint' | 'points' | 'polyline' | 'mask' | 'polygon' | 'ellipse'",
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filter?': 'string',
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'project_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'settings_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'string',
        'task_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-organization?': 'string' })),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(QualityRequirementSchema) } },
          description: '',
        },
      },
    }),
    validator('json', QualityRequirementRequestSchema),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(QualityRequirementSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(QualityRequirementSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', QualityRequirementRequestSchema),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(QualityRequirementSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', PatchedQualityRequirementRequestSchema),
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
              schema: resolver(type(QualityRequirementSchema).array()),
            },
          },
          description: '',
        },
      },
    }),
    validator('json', QualityRequirementBulkCreateRequestSchema),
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
            'application/vnd.cvat+json': { schema: resolver(PaginatedRequestListSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      type({
        'action?': 'string',
        'filter?': 'string',
        'format?': 'string',
        'job_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'project_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'string',
        'status?': "'queued' | 'started' | 'failed' | 'finished'",
        'subresource?': 'string',
        'target?': 'string',
        'task_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(RequestSchema) } },
          description: '',
        },
      },
    }),
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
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
            'application/vnd.oai.openapi': { schema: resolver(type({})) },
            'application/yaml': { schema: resolver(type({})) },
            'application/vnd.oai.openapi+json': { schema: resolver(type({})) },
            'application/json': { schema: resolver(type({})) },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      type({
        'lang?': type.enumerated(
          'af',
          'ar',
          'ar-dz',
          'ast',
          'az',
          'be',
          'bg',
          'bn',
          'br',
          'bs',
          'ca',
          'ckb',
          'cs',
          'cy',
          'da',
          'de',
          'dsb',
          'el',
          'en',
          'en-au',
          'en-gb',
          'eo',
          'es',
          'es-ar',
          'es-co',
          'es-mx',
          'es-ni',
          'es-ve',
          'et',
          'eu',
          'fa',
          'fi',
          'fr',
          'fy',
          'ga',
          'gd',
          'gl',
          'he',
          'hi',
          'hr',
          'hsb',
          'hu',
          'hy',
          'ia',
          'id',
          'ig',
          'io',
          'is',
          'it',
          'ja',
          'ka',
          'kab',
          'kk',
          'km',
          'kn',
          'ko',
          'ky',
          'lb',
          'lt',
          'lv',
          'mk',
          'ml',
          'mn',
          'mr',
          'ms',
          'my',
          'nb',
          'ne',
          'nl',
          'nn',
          'os',
          'pa',
          'pl',
          'pt',
          'pt-br',
          'ro',
          'ru',
          'sk',
          'sl',
          'sq',
          'sr',
          'sr-latn',
          'sv',
          'sw',
          'ta',
          'te',
          'tg',
          'th',
          'tk',
          'tr',
          'tt',
          'udm',
          'ug',
          'uk',
          'ur',
          'uz',
          'vi',
          'zh-hans',
          'zh-hant',
        ),
        'scheme?': "'json' | 'yaml'",
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(AboutSchema) } },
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
          content: { 'application/vnd.cvat+json': { schema: resolver(DatasetFormatsSchema) } },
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
          content: { 'application/vnd.cvat+json': { schema: resolver(PluginsSchema) } },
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
            'application/vnd.cvat+json': { schema: resolver(type(FileInfoSchema).array()) },
          },
          description: '',
        },
      },
    }),
    validator('query', type({ 'directory?': 'string', 'search?': 'string' })),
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
            'application/vnd.cvat+json': { schema: resolver(PaginatedTaskReadListSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      type({
        'assignee?': 'string',
        'dimension?': "'1d' | '2d' | '3d'",
        'filter?': 'string',
        'media_type?': "'image' | 'point_cloud' | 'audio'",
        'mode?': "'annotation' | 'interpolation'",
        'name?': 'string',
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'owner?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'project_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'project_name?': 'string',
        'search?': 'string',
        'sort?': 'string',
        'status?': "'annotation' | 'validation' | 'completed'",
        'subset?': 'string',
        'tracker_link?': 'string',
        'validation_mode?': "'gt' | 'gt_pool'",
      }),
    ),
    validator('header', type({ 'x-organization?': 'string' })),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(TaskReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'query',
      type({
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-organization?': 'string' })),
    validator('json', TaskWriteRequestSchema),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(TaskReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(TaskReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', PatchedTaskWriteRequestSchema),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(LabeledDataSchema) } },
          description: '',
        },
        '400': { description: 'Exporting without data is not allowed' },
        '410': { description: 'API endpoint no longer handles exporting process' },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', LabeledDataRequestSchema),
    validator(
      'form',
      type({
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              label_id: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'group?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).or('null'),
              ),
              'source?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              frame: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'attributes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    spec_id: type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    value: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  }),
                ).array(),
              ),
            }),
          ).array(),
        ),
        'shapes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              type: ShapeTypeSchema,
              'occluded?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'outside?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'z_order?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              'rotation?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= 0 & number <= 360'),
              'points?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                ).array(),
              ),
              'id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              label_id: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'group?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).or('null'),
              ),
              'source?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              frame: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'attributes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    spec_id: type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    value: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  }),
                ).array(),
              ),
              'score?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= 0 & number <= 1'),
              'elements?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    type: ShapeTypeSchema,
                    'occluded?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'outside?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'z_order?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    'rotation?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .to('number >= 0 & number <= 360'),
                    'points?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                            ? Number(data)
                            : Number.NaN
                          return Number.isFinite(value) ? value : ctx.error('a number')
                        }),
                      ).array(),
                    ),
                    'id?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                      ).or('null'),
                    ),
                    label_id: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                    'group?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          })
                          .to('number.integer >= 0'),
                      ).or('null'),
                    ),
                    'source?': type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    frame: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                    'attributes?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          spec_id: type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                          value: type('string').narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          ),
                        }),
                      ).array(),
                    ),
                    'score?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .to('number >= 0 & number <= 1'),
                  }),
                ).array(),
              ),
            }),
          ).array(),
        ),
        'tracks?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              label_id: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'group?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).or('null'),
              ),
              'source?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              frame: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'attributes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    spec_id: type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    value: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  }),
                ).array(),
              ),
              shapes: type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    type: ShapeTypeSchema,
                    'occluded?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'outside?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'z_order?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    'rotation?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .to('number >= 0 & number <= 360'),
                    'points?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                            ? Number(data)
                            : Number.NaN
                          return Number.isFinite(value) ? value : ctx.error('a number')
                        }),
                      ).array(),
                    ),
                    'attributes?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          spec_id: type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                          value: type('string').narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          ),
                        }),
                      ).array(),
                    ),
                    'id?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                      ).or('null'),
                    ),
                    frame: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                  }),
                ).array(),
              ),
              'elements?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    'id?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                      ).or('null'),
                    ),
                    label_id: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                    'group?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          })
                          .to('number.integer >= 0'),
                      ).or('null'),
                    ),
                    'source?': type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    frame: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                    'attributes?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          spec_id: type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                          value: type('string').narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          ),
                        }),
                      ).array(),
                    ),
                    shapes: type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          type: ShapeTypeSchema,
                          'occluded?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'outside?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'z_order?': type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                          'rotation?': type('string')
                            .pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                data,
                              )
                                ? Number(data)
                                : Number.NaN
                              return Number.isFinite(value) ? value : ctx.error('a number')
                            })
                            .to('number >= 0 & number <= 360'),
                          'points?': type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type('string').pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                  data,
                                )
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isFinite(value) ? value : ctx.error('a number')
                              }),
                            ).array(),
                          ),
                          'attributes?': type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type({
                                spec_id: type('string').pipe((data, ctx) => {
                                  const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                    ? Number(data)
                                    : Number.NaN
                                  return Number.isSafeInteger(value)
                                    ? value
                                    : ctx.error('an integer')
                                }),
                                value: type('string').narrow(
                                  (data, ctx) =>
                                    [...data].length <= 4096 ||
                                    ctx.mustBe('at most 4096 characters'),
                                ),
                              }),
                            ).array(),
                          ),
                          'id?': type('unknown').pipe(
                            (data) => (data === 'null' ? null : data),
                            type(
                              type('string').pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                              }),
                            ).or('null'),
                          ),
                          frame: type('string')
                            .pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                ? Number(data)
                                : Number.NaN
                              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                            })
                            .to('number.integer >= 0'),
                        }),
                      ).array(),
                    ),
                  }),
                ).array(),
              ),
            }),
          ).array(),
        ),
        'intervals?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              label_id: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'group?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).or('null'),
              ),
              'source?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'attributes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    spec_id: type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    value: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  }),
                ).array(),
              ),
              'score?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= 0 & number <= 1'),
              start: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0')
                .describe('Must be within the task frame bounds.'),
              stop: type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                )
                  .or('null')
                  .describe('Exclusive interval end. May be one greater than the task stop frame.'),
              ),
            }),
          ).array(),
        ),
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(RqIdSchema) } },
          description: 'Uploading has been started',
        },
        '405': { description: 'Format is not available' },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'cloud_storage_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filename?': 'string',
        'format?': 'string',
        'import_mode?': "'append' | 'replace'",
        'location?': "'cloud_storage' | 'local'",
        'use_default_location?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    validator('json', AnnotationFileRequestSchema),
    validator('form', AnnotationFileRequestSchema),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(LabeledDataSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ action: "'create' | 'delete' | 'update'" })),
    validator('json', PatchedLabeledDataRequestSchema),
    validator(
      'form',
      type({
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              label_id: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'group?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).or('null'),
              ),
              'source?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              frame: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'attributes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    spec_id: type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    value: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  }),
                ).array(),
              ),
            }),
          ).array(),
        ),
        'shapes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              type: ShapeTypeSchema,
              'occluded?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'outside?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
              ),
              'z_order?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
              'rotation?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= 0 & number <= 360'),
              'points?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                ).array(),
              ),
              'id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              label_id: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'group?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).or('null'),
              ),
              'source?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              frame: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'attributes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    spec_id: type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    value: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  }),
                ).array(),
              ),
              'score?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= 0 & number <= 1'),
              'elements?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    type: ShapeTypeSchema,
                    'occluded?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'outside?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'z_order?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    'rotation?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .to('number >= 0 & number <= 360'),
                    'points?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                            ? Number(data)
                            : Number.NaN
                          return Number.isFinite(value) ? value : ctx.error('a number')
                        }),
                      ).array(),
                    ),
                    'id?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                      ).or('null'),
                    ),
                    label_id: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                    'group?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          })
                          .to('number.integer >= 0'),
                      ).or('null'),
                    ),
                    'source?': type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    frame: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                    'attributes?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          spec_id: type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                          value: type('string').narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          ),
                        }),
                      ).array(),
                    ),
                    'score?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .to('number >= 0 & number <= 1'),
                  }),
                ).array(),
              ),
            }),
          ).array(),
        ),
        'tracks?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              label_id: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'group?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).or('null'),
              ),
              'source?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              frame: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'attributes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    spec_id: type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    value: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  }),
                ).array(),
              ),
              shapes: type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    type: ShapeTypeSchema,
                    'occluded?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'outside?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'z_order?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    'rotation?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .to('number >= 0 & number <= 360'),
                    'points?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                            ? Number(data)
                            : Number.NaN
                          return Number.isFinite(value) ? value : ctx.error('a number')
                        }),
                      ).array(),
                    ),
                    'attributes?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          spec_id: type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                          value: type('string').narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          ),
                        }),
                      ).array(),
                    ),
                    'id?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                      ).or('null'),
                    ),
                    frame: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                  }),
                ).array(),
              ),
              'elements?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    'id?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                        }),
                      ).or('null'),
                    ),
                    label_id: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                    'group?': type('unknown').pipe(
                      (data) => (data === 'null' ? null : data),
                      type(
                        type('string')
                          .pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          })
                          .to('number.integer >= 0'),
                      ).or('null'),
                    ),
                    'source?': type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    frame: type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      })
                      .to('number.integer >= 0'),
                    'attributes?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          spec_id: type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                          value: type('string').narrow(
                            (data, ctx) =>
                              [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                          ),
                        }),
                      ).array(),
                    ),
                    shapes: type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          type: ShapeTypeSchema,
                          'occluded?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'outside?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'z_order?': type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                          }),
                          'rotation?': type('string')
                            .pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                data,
                              )
                                ? Number(data)
                                : Number.NaN
                              return Number.isFinite(value) ? value : ctx.error('a number')
                            })
                            .to('number >= 0 & number <= 360'),
                          'points?': type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type('string').pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                  data,
                                )
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isFinite(value) ? value : ctx.error('a number')
                              }),
                            ).array(),
                          ),
                          'attributes?': type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type({
                                spec_id: type('string').pipe((data, ctx) => {
                                  const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                    ? Number(data)
                                    : Number.NaN
                                  return Number.isSafeInteger(value)
                                    ? value
                                    : ctx.error('an integer')
                                }),
                                value: type('string').narrow(
                                  (data, ctx) =>
                                    [...data].length <= 4096 ||
                                    ctx.mustBe('at most 4096 characters'),
                                ),
                              }),
                            ).array(),
                          ),
                          'id?': type('unknown').pipe(
                            (data) => (data === 'null' ? null : data),
                            type(
                              type('string').pipe((data, ctx) => {
                                const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                  ? Number(data)
                                  : Number.NaN
                                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                              }),
                            ).or('null'),
                          ),
                          frame: type('string')
                            .pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                ? Number(data)
                                : Number.NaN
                              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                            })
                            .to('number.integer >= 0'),
                        }),
                      ).array(),
                    ),
                  }),
                ).array(),
              ),
            }),
          ).array(),
        ),
        'intervals?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'id?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).or('null'),
              ),
              label_id: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0'),
              'group?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                ).or('null'),
              ),
              'source?': type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'attributes?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    spec_id: type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    value: type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  }),
                ).array(),
              ),
              'score?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .to('number >= 0 & number <= 1'),
              start: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0')
                .describe('Must be within the task frame bounds.'),
              stop: type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= 0'),
                )
                  .or('null')
                  .describe('Exclusive interval end. May be one greater than the task stop frame.'),
              ),
            }),
          ).array(),
        ),
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(RqIdSchema) } },
          description: 'Creating a backup file has been started',
        },
        '400': { description: 'Wrong query parameters were passed' },
        '409': {
          content: { 'application/vnd.cvat+json': { schema: resolver(RqIdSchema) } },
          description: 'The backup process has already been initiated and is not yet finished',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'cloud_storage_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filename?': 'string',
        'lightweight?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'location?': "'cloud_storage' | 'local'",
      }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'number?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'quality?': "'compressed' | 'original'",
        type: "'chunk' | 'context_image' | 'frame'",
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(DataResponseSchema) } },
          description: 'Request to attach a data to a task has been accepted',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'header',
      type({
        'upload-finish?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'upload-multiple?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'upload-start?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', DataRequestSchema),
    validator(
      'form',
      type({
        'chunk_size?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 0 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Maximum number of frames per chunk'),
        ),
        'image_quality?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe(
            'Image quality to use during annotation, required for image and video-based tasks',
          ),
        'start_frame?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 2147483647')
          .describe('First frame index'),
        'stop_frame?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 2147483647')
          .describe('Last frame index'),
        'frame_filter?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("Frame filter. The only supported syntax is: 'step=N'"),
        'client_files?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('File[]')
          .describe(
            '\nUploaded files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
          ),
        'server_files?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
            ).array(),
          )
          .describe(
            '\nPaths to files from a file share mounted on the server, or from a cloud storage.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
          ),
        'remote_files?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
            ).array(),
          )
          .describe(
            '\nDirect download URLs for files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
          ),
        'use_zip_chunks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'When true, video chunks will be represented as zip archives with decoded video frames.\nWhen false, video chunks are represented as video segments\n',
          ),
        'server_files_exclude?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
            ).array(),
          )
          .describe(
            "Paths to files and directories from a file share mounted on the server, or from a cloud storage\nthat should be excluded from the directories specified in server_files.\nThis option cannot be used together with filename_pattern.\nThe server_files_exclude parameter cannot be used to exclude a part of dataset from an archive.\n\nExamples:\n\nExclude all files from subfolder 'sub/sub_1/sub_2'and single file 'sub/image.jpg' from specified folder:\nserver_files = ['sub/'], server_files_exclude = ['sub/sub_1/sub_2/', 'sub/image.jpg']\n\nExclude all cloud storage files with prefix 'sub' from the content of manifest file:\nserver_files = ['manifest.jsonl'], server_files_exclude = ['sub/']\n",
          ),
        'cloud_storage_id?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          )
            .or('null')
            .describe(
              'If not null, the files referenced by server_files will be retrieved\nfrom the cloud storage with the specified ID.\nThe cloud storages applicable depend on the context.\nIn the user sandbox, only the user sandbox cloud storages can be used.\nIn an organization, only the organization cloud storages can be used.\n',
            ),
        ),
        'use_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Enable or disable task data chunk caching for the task.\nRead more: https://docs.cvat.ai/docs/manual/advanced/data_on_fly/\n',
          ),
        'copy_data?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Copy data from the server file share to CVAT during the task creation.\nThis will create a copy of the data, making the server independent from\nthe file share availability\n',
          ),
        'storage_method?': StorageMethodSchema,
        'sorting_method?': SortingMethodSchema,
        'filename_pattern?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'A filename filter for cloud storage files\nlisted in the manifest. Supports fnmatch wildcards.\nRead more: https://docs.python.org/3/library/fnmatch.html\n',
          ),
        'job_file_mapping?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type('string')
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                    ),
                ).array(),
              ),
            ).array(),
          )
          .describe(
            '\nRepresents a file-to-job mapping.\nUseful to specify a custom job configuration during task creation.\nThis option is not compatible with most other job split-related options.\nFiles in the jobs must not overlap or repeat.\nJob file mapping files must be a subset of the input files.\nIf directories are specified in server_files, all files obtained by recursive search\nin the specified directories will be used as input files.\nIn case of missing items in the input files, an error will be raised.\n\nExample:\n[\n\n    ["file1.jpg", "file2.jpg"], # job #1 files\n    ["file3.png"], # job #2 files\n    ["file4.jpg", "file5.png", "file6.bmp"], # job #3 files\n]\n',
          ),
        'upload_file_order?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                ),
            ).array(),
          )
          .describe(
            'Allows to specify file order for client_file uploads.\nOnly valid with the "predefined" sorting method selected.\n\nTo state that the input files are sent in the correct order,\npass an empty list.\n\nIf you want to send files in an arbitrary order\nand reorder them afterwards on the server,\npass the list of file names in the required order.\n',
          ),
        'validation_params?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type({
              mode: ValidationModeSchema,
              'frame_selection_method?': FrameSelectionMethodSchema,
              'random_seed?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 0')
                .describe(
                  'The seed value for the random number generator.\nThe same value will produce the same frame sets.\nApplicable only to random frame selection methods.\nBy default, a random value is used.\n',
                ),
              'frames?': type('unknown')
                .pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(
                    type('string')
                      .narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      )
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
                      ),
                  ).array(),
                )
                .describe(
                  'The list of file names to be included in the validation set.\nApplicable only to the "manual" frame selection method.\nCan only be used for images.\n',
                ),
              'frame_count?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe(
                  'The number of frames to be included in the validation set.\nApplicable only to the "random_uniform" frame selection method\n',
                ),
              'frame_share?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .describe(
                  'The share of frames to be included in the validation set.\nApplicable only to the "random_uniform" frame selection method\n',
                ),
              'frames_per_job_count?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .to('number.integer >= 1')
                .describe(
                  'The number of frames to be included in the validation set from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
                ),
              'frames_per_job_share?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .describe(
                  'The share of frames to be included in the validation set from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
                ),
            }),
          ).or('null'),
        ),
      }).describe(
        'Read more about parameters here:\nhttps://docs.cvat.ai/docs/manual/basics/create-annotation-task/#advanced-configuration',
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
          content: { 'application/vnd.cvat+json': { schema: resolver(DataMetaReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(DataMetaReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', PatchedDataMetaWriteRequestSchema),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(RqIdSchema) } },
          description: 'Exporting has been started',
        },
        '405': { description: 'Format is not available' },
        '409': {
          content: { 'application/vnd.cvat+json': { schema: resolver(RqIdSchema) } },
          description: 'Exporting is already in progress',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'cloud_storage_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filename?': 'string',
        format: 'string',
        'location?': "'cloud_storage' | 'local'",
        'save_images?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'prefer?': 'string' })),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(RqStatusSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
            'application/vnd.cvat+json': { schema: resolver(TaskValidationLayoutReadSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
            'application/vnd.cvat+json': { schema: resolver(TaskValidationLayoutReadSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', PatchedTaskValidationLayoutWriteRequestSchema),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(RqIdSchema) } },
          description: 'Import of the backup file has started',
        },
      },
    }),
    validator(
      'query',
      type({
        'cloud_storage_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filename?': 'string',
        'location?': "'cloud_storage' | 'local'",
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-organization?': 'string' })),
    validator('json', TaskFileRequestSchema),
    validator('form', TaskFileRequestSchema),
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
            'application/vnd.cvat+json': { schema: resolver(PaginatedMetaUserListSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      type({
        'filter?': 'string',
        'first_name?': 'string',
        'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'last_name?': 'string',
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'sort?': 'string',
        'username?': 'string',
      }),
    ),
    validator('header', type({ 'x-organization?': 'string' })),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(MetaUserSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-organization?': 'string' })),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(MetaUserSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', PatchedUserRequestSchema),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(MetaUserSchema) } },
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
            'application/vnd.cvat+json': { schema: resolver(PaginatedWebhookReadListSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      type({
        'filter?': 'string',
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'owner?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'project_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'sort?': 'string',
        'target_url?': 'string',
        'type?': "'organization' | 'project' | 'server'",
      }),
    ),
    validator('header', type({ 'x-organization?': 'string' })),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(WebhookReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'query',
      type({
        'org?': 'string',
        'org_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-organization?': 'string' })),
    validator('json', WebhookWriteRequestSchema),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(WebhookReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(WebhookReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', WebhookWriteRequestSchema),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(WebhookReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', PatchedWebhookWriteRequestSchema),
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
              schema: resolver(PaginatedWebhookDeliveryReadListSchema),
            },
          },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(WebhookDeliveryReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        delivery_id: type('string').and(/^\d+$/),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
      type({
        delivery_id: type('string').and(/^\d+$/),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(WebhookDeliveryReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(EventsSchema) } },
          description: '',
        },
      },
    }),
    validator('query', type({ 'type?': "'all' | 'organization' | 'project' | 'server'" })),
    (c) => { throw new Error('Not implemented') },
  )
