import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        guide_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        file: v.pipe(v.file(), v.metadata({ writeOnly: true })),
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
    validator(
      'param',
      v.object({
        uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
      v.partial(
        v.object({
          filter: v.string(),
          name: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          read_only: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          search: v.string(),
          sort: v.string(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.partial(
        v.object({
          credentials_type: v.picklist([
            'KEY_SECRET_KEY_PAIR',
            'ACCOUNT_NAME_TOKEN_PAIR',
            'KEY_FILE_PATH',
            'ANONYMOUS_ACCESS',
            'CONNECTION_STRING',
          ]),
          filter: v.string(),
          name: v.string(),
          org: v.string(),
          org_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          owner: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          provider_type: v.picklist(['AWS_S3_BUCKET', 'AZURE_CONTAINER', 'GOOGLE_CLOUD_STORAGE']),
          resource: v.string(),
          search: v.string(),
          sort: v.string(),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-organization': v.string() }))),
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
      v.partial(
        v.object({
          org: v.string(),
          org_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-organization': v.string() }))),
    validator('json', CloudStorageWriteRequestSchema),
    validator(
      'form',
      v.object({
        provider_type: ProviderTypeEnumSchema,
        resource: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(222)),
        display_name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63)),
        owner: v.optional(BasicUserRequestSchema),
        credentials_type: CredentialsTypeEnumSchema,
        session_token: v.optional(v.pipe(v.string(), v.maxCodePoints(440))),
        account_name: v.optional(v.pipe(v.string(), v.maxCodePoints(24))),
        key: v.optional(v.pipe(v.string(), v.maxCodePoints(40))),
        secret_key: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
        connection_string: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
        key_file: v.optional(v.file()),
        specific_attributes: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
        description: v.optional(v.string()),
        manifests: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
          ),
          [],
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', PatchedCloudStorageWriteRequestSchema),
    validator(
      'form',
      v.object({
        provider_type: v.optional(ProviderTypeEnumSchema),
        resource: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(222))),
        display_name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63))),
        owner: v.optional(BasicUserRequestSchema),
        credentials_type: v.optional(CredentialsTypeEnumSchema),
        session_token: v.optional(v.pipe(v.string(), v.maxCodePoints(440))),
        account_name: v.optional(v.pipe(v.string(), v.maxCodePoints(24))),
        key: v.optional(v.pipe(v.string(), v.maxCodePoints(40))),
        secret_key: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
        connection_string: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
        key_file: v.optional(v.file()),
        specific_attributes: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
        description: v.optional(v.string()),
        manifests: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
          ),
          [],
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
          content: { 'application/vnd.cvat+json': { schema: resolver(v.string()) } },
          description: 'Cloud Storage actions (GET | PUT | DELETE)',
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          manifest_path: v.string(),
          next_token: v.string(),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          prefix: v.string(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
              schema: resolver(v.picklist(['AVAILABLE', 'NOT_FOUND', 'FORBIDDEN'])),
            },
          },
          description: 'Cloud Storage Status',
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.partial(
        v.object({
          filter: v.string(),
          frame_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          issue_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          job_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          org: v.string(),
          org_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          owner: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          sort: v.string(),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-organization': v.string() }))),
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
      v.partial(
        v.object({
          org: v.string(),
          org_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-organization': v.string() }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.partial(
        v.object({
          filter: v.string(),
          org: v.string(),
          org_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.string(),
          task_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-organization': v.string() }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.partial(
        v.object({
          action: v.literal('download'),
          filename: v.string(),
          from: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          job_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          org_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          project_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          query_id: v.string(),
          task_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          to: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          user_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(ClientEventsSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          org: v.string(),
          org_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-organization': v.string() }))),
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
      v.partial(
        v.object({
          cloud_storage_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          filename: v.string(),
          from: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          job_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          location: v.picklist(['cloud_storage', 'local']),
          org_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          project_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          task_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          to: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          user_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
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
            'application/vnd.cvat+json': { schema: resolver(PaginatedUserGrowthDataListSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          filter: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.string(),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(UserGrowthDataSchema) } },
          description: '',
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.partial(
        v.object({
          accepted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          filter: v.string(),
          org: v.string(),
          org_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          owner: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          sort: v.string(),
          user_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-organization': v.string() }))),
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
      v.partial(
        v.object({
          org: v.string(),
          org_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-organization': v.string() }))),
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
    validator('param', v.object({ key: v.string() })),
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
    validator('param', v.object({ key: v.string() })),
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
    validator('param', v.object({ key: v.string() })),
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
    validator('param', v.object({ key: v.string() })),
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
    validator('param', v.object({ key: v.string() })),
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
      v.partial(
        v.object({
          assignee: v.string(),
          filter: v.string(),
          frame_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          job_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          org: v.string(),
          org_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          owner: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          resolved: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          search: v.string(),
          sort: v.string(),
          task_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-organization': v.string() }))),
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
      v.partial(
        v.object({
          org: v.string(),
          org_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-organization': v.string() }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.partial(
        v.object({
          assignee: v.string(),
          dimension: v.picklist(['1d', '2d', '3d']),
          filter: v.string(),
          media_type: v.picklist(['image', 'point_cloud', 'audio']),
          mode: v.picklist(['annotation', 'interpolation']),
          org: v.string(),
          org_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          parent_job_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          project_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          project_name: v.string(),
          search: v.string(),
          sort: v.string(),
          stage: v.picklist(['annotation', 'validation', 'acceptance']),
          state: v.picklist(['new', 'in progress', 'completed', 'rejected']),
          task_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          task_name: v.string(),
          type: v.picklist(['annotation', 'ground_truth', 'replica']),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-organization': v.string() }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          action: v.string(),
          cloud_storage_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          filename: v.string(),
          format: v.string(),
          location: v.picklist(['cloud_storage', 'local']),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', LabeledDataRequestSchema),
    validator(
      'form',
      v.object({
        version: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.object({
                id: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                    ),
                  ),
                ),
                label_id: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(0),
                ),
                group: v.pipe(
                  v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                      ),
                    ),
                    '0',
                  ),
                  v.metadata({ default: 0 }),
                ),
                source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
                frame: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(0),
                ),
                attributes: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.object({
                        spec_id: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        value: v.pipe(v.string(), v.maxCodePoints(4096)),
                      }),
                    ),
                  ),
                  [],
                ),
              }),
            ),
          ),
          [],
        ),
        shapes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.object({
                type: ShapeTypeSchema,
                occluded: v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  'false',
                ),
                outside: v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  'false',
                ),
                z_order: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    '0',
                  ),
                  v.metadata({ default: 0 }),
                ),
                rotation: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.finite(),
                      v.minValue(0),
                      v.maxValue(360),
                    ),
                    '0',
                  ),
                  v.metadata({ default: 0 }),
                ),
                points: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                    ),
                  ),
                ),
                id: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                    ),
                  ),
                ),
                label_id: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(0),
                ),
                group: v.pipe(
                  v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                      ),
                    ),
                    '0',
                  ),
                  v.metadata({ default: 0 }),
                ),
                source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
                frame: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(0),
                ),
                attributes: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.object({
                        spec_id: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        value: v.pipe(v.string(), v.maxCodePoints(4096)),
                      }),
                    ),
                  ),
                  [],
                ),
                score: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      v.metadata({ type: 'number', minimum: 0, maximum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.finite(),
                      v.minValue(0),
                      v.maxValue(1),
                    ),
                    '1',
                  ),
                  v.metadata({ default: 1 }),
                ),
                elements: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.object({
                        type: ShapeTypeSchema,
                        occluded: v.optional(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          'false',
                        ),
                        outside: v.optional(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          'false',
                        ),
                        z_order: v.pipe(
                          v.optional(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                            '0',
                          ),
                          v.metadata({ default: 0 }),
                        ),
                        rotation: v.pipe(
                          v.optional(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                              v.minValue(0),
                              v.maxValue(360),
                            ),
                            '0',
                          ),
                          v.metadata({ default: 0 }),
                        ),
                        points: v.optional(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({ type: 'number' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                              ),
                            ),
                          ),
                        ),
                        id: v.optional(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                        ),
                        label_id: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                        group: v.pipe(
                          v.optional(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.nullable(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer', minimum: 0 }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                  v.minValue(0),
                                ),
                              ),
                            ),
                            '0',
                          ),
                          v.metadata({ default: 0 }),
                        ),
                        source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
                        frame: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                        attributes: v.optional(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.object({
                                spec_id: v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                                value: v.pipe(v.string(), v.maxCodePoints(4096)),
                              }),
                            ),
                          ),
                          [],
                        ),
                        score: v.pipe(
                          v.optional(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number', minimum: 0, maximum: 1 }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                              v.minValue(0),
                              v.maxValue(1),
                            ),
                            '1',
                          ),
                          v.metadata({ default: 1 }),
                        ),
                      }),
                    ),
                  ),
                ),
              }),
            ),
          ),
          [],
        ),
        tracks: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.object({
                id: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                    ),
                  ),
                ),
                label_id: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(0),
                ),
                group: v.pipe(
                  v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                      ),
                    ),
                    '0',
                  ),
                  v.metadata({ default: 0 }),
                ),
                source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
                frame: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(0),
                ),
                attributes: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.object({
                        spec_id: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        value: v.pipe(v.string(), v.maxCodePoints(4096)),
                      }),
                    ),
                  ),
                  [],
                ),
                shapes: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.object({
                      type: ShapeTypeSchema,
                      occluded: v.optional(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        'false',
                      ),
                      outside: v.optional(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        'false',
                      ),
                      z_order: v.pipe(
                        v.optional(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                          '0',
                        ),
                        v.metadata({ default: 0 }),
                      ),
                      rotation: v.pipe(
                        v.optional(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                            v.minValue(0),
                            v.maxValue(360),
                          ),
                          '0',
                        ),
                        v.metadata({ default: 0 }),
                      ),
                      points: v.optional(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                            ),
                          ),
                        ),
                      ),
                      attributes: v.optional(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.object({
                              spec_id: v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                              value: v.pipe(v.string(), v.maxCodePoints(4096)),
                            }),
                          ),
                        ),
                        [],
                      ),
                      id: v.optional(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) => (input === 'null' ? null : input)),
                          v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                          ),
                        ),
                      ),
                      frame: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 0 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(0),
                      ),
                    }),
                  ),
                ),
                elements: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.object({
                        id: v.optional(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                        ),
                        label_id: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                        group: v.pipe(
                          v.optional(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.nullable(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer', minimum: 0 }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                  v.minValue(0),
                                ),
                              ),
                            ),
                            '0',
                          ),
                          v.metadata({ default: 0 }),
                        ),
                        source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
                        frame: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                        attributes: v.optional(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.object({
                                spec_id: v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                                value: v.pipe(v.string(), v.maxCodePoints(4096)),
                              }),
                            ),
                          ),
                          [],
                        ),
                        shapes: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.object({
                              type: ShapeTypeSchema,
                              occluded: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                  v.transform((input) =>
                                    /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  ),
                                ),
                                'false',
                              ),
                              outside: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                  v.transform((input) =>
                                    /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  ),
                                ),
                                'false',
                              ),
                              z_order: v.pipe(
                                v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({ type: 'integer' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.safeInteger(),
                                  ),
                                  '0',
                                ),
                                v.metadata({ default: 0 }),
                              ),
                              rotation: v.pipe(
                                v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                    v.minValue(0),
                                    v.maxValue(360),
                                  ),
                                  '0',
                                ),
                                v.metadata({ default: 0 }),
                              ),
                              points: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  ),
                                  v.array(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                      v.metadata({ type: 'number' }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.finite(),
                                    ),
                                  ),
                                ),
                              ),
                              attributes: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  ),
                                  v.array(
                                    v.object({
                                      spec_id: v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                        v.metadata({ type: 'integer' }),
                                        v.transform((input) => Number(input)),
                                        v.number(),
                                        v.safeInteger(),
                                      ),
                                      value: v.pipe(v.string(), v.maxCodePoints(4096)),
                                    }),
                                  ),
                                ),
                                [],
                              ),
                              id: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({ type: 'integer' }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                    ),
                                  ),
                                ),
                              ),
                              frame: v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer', minimum: 0 }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                                v.minValue(0),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                  ),
                ),
              }),
            ),
          ),
          [],
        ),
        intervals: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.object({
                id: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                    ),
                  ),
                ),
                label_id: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(0),
                ),
                group: v.pipe(
                  v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                      ),
                    ),
                    '0',
                  ),
                  v.metadata({ default: 0 }),
                ),
                source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
                attributes: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.object({
                        spec_id: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        value: v.pipe(v.string(), v.maxCodePoints(4096)),
                      }),
                    ),
                  ),
                  [],
                ),
                score: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      v.metadata({ type: 'number', minimum: 0, maximum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.finite(),
                      v.minValue(0),
                      v.maxValue(1),
                    ),
                    '1',
                  ),
                  v.metadata({ default: 1 }),
                ),
                start: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 0 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(0),
                  ),
                  v.description('Must be within the task frame bounds.'),
                ),
                stop: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 0 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(0),
                      ),
                    ),
                  ),
                  v.description(
                    'Exclusive interval end. May be one greater than the task stop frame.',
                  ),
                ),
              }),
            ),
          ),
          [],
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        cloud_storage_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        filename: v.optional(v.string()),
        format: v.optional(v.string()),
        import_mode: v.optional(v.picklist(['append', 'replace']), 'replace'),
        location: v.optional(v.picklist(['cloud_storage', 'local'])),
        use_default_location: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.object({ action: v.picklist(['create', 'delete', 'update']) })),
    validator('json', PatchedLabeledDataRequestSchema),
    validator(
      'form',
      v.object({
        version: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.object({
                id: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                    ),
                  ),
                ),
                label_id: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(0),
                ),
                group: v.pipe(
                  v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                      ),
                    ),
                    '0',
                  ),
                  v.metadata({ default: 0 }),
                ),
                source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
                frame: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(0),
                ),
                attributes: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.object({
                        spec_id: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        value: v.pipe(v.string(), v.maxCodePoints(4096)),
                      }),
                    ),
                  ),
                  [],
                ),
              }),
            ),
          ),
          [],
        ),
        shapes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.object({
                type: ShapeTypeSchema,
                occluded: v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  'false',
                ),
                outside: v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  'false',
                ),
                z_order: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    '0',
                  ),
                  v.metadata({ default: 0 }),
                ),
                rotation: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.finite(),
                      v.minValue(0),
                      v.maxValue(360),
                    ),
                    '0',
                  ),
                  v.metadata({ default: 0 }),
                ),
                points: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                    ),
                  ),
                ),
                id: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                    ),
                  ),
                ),
                label_id: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(0),
                ),
                group: v.pipe(
                  v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                      ),
                    ),
                    '0',
                  ),
                  v.metadata({ default: 0 }),
                ),
                source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
                frame: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(0),
                ),
                attributes: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.object({
                        spec_id: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        value: v.pipe(v.string(), v.maxCodePoints(4096)),
                      }),
                    ),
                  ),
                  [],
                ),
                score: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      v.metadata({ type: 'number', minimum: 0, maximum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.finite(),
                      v.minValue(0),
                      v.maxValue(1),
                    ),
                    '1',
                  ),
                  v.metadata({ default: 1 }),
                ),
                elements: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.object({
                        type: ShapeTypeSchema,
                        occluded: v.optional(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          'false',
                        ),
                        outside: v.optional(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          'false',
                        ),
                        z_order: v.pipe(
                          v.optional(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                            '0',
                          ),
                          v.metadata({ default: 0 }),
                        ),
                        rotation: v.pipe(
                          v.optional(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                              v.minValue(0),
                              v.maxValue(360),
                            ),
                            '0',
                          ),
                          v.metadata({ default: 0 }),
                        ),
                        points: v.optional(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({ type: 'number' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                              ),
                            ),
                          ),
                        ),
                        id: v.optional(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                        ),
                        label_id: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                        group: v.pipe(
                          v.optional(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.nullable(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer', minimum: 0 }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                  v.minValue(0),
                                ),
                              ),
                            ),
                            '0',
                          ),
                          v.metadata({ default: 0 }),
                        ),
                        source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
                        frame: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                        attributes: v.optional(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.object({
                                spec_id: v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                                value: v.pipe(v.string(), v.maxCodePoints(4096)),
                              }),
                            ),
                          ),
                          [],
                        ),
                        score: v.pipe(
                          v.optional(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number', minimum: 0, maximum: 1 }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                              v.minValue(0),
                              v.maxValue(1),
                            ),
                            '1',
                          ),
                          v.metadata({ default: 1 }),
                        ),
                      }),
                    ),
                  ),
                ),
              }),
            ),
          ),
          [],
        ),
        tracks: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.object({
                id: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                    ),
                  ),
                ),
                label_id: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(0),
                ),
                group: v.pipe(
                  v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                      ),
                    ),
                    '0',
                  ),
                  v.metadata({ default: 0 }),
                ),
                source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
                frame: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(0),
                ),
                attributes: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.object({
                        spec_id: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        value: v.pipe(v.string(), v.maxCodePoints(4096)),
                      }),
                    ),
                  ),
                  [],
                ),
                shapes: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.object({
                      type: ShapeTypeSchema,
                      occluded: v.optional(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        'false',
                      ),
                      outside: v.optional(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        'false',
                      ),
                      z_order: v.pipe(
                        v.optional(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                          '0',
                        ),
                        v.metadata({ default: 0 }),
                      ),
                      rotation: v.pipe(
                        v.optional(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                            v.minValue(0),
                            v.maxValue(360),
                          ),
                          '0',
                        ),
                        v.metadata({ default: 0 }),
                      ),
                      points: v.optional(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                            ),
                          ),
                        ),
                      ),
                      attributes: v.optional(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.object({
                              spec_id: v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                              value: v.pipe(v.string(), v.maxCodePoints(4096)),
                            }),
                          ),
                        ),
                        [],
                      ),
                      id: v.optional(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) => (input === 'null' ? null : input)),
                          v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                          ),
                        ),
                      ),
                      frame: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 0 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(0),
                      ),
                    }),
                  ),
                ),
                elements: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.object({
                        id: v.optional(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                        ),
                        label_id: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                        group: v.pipe(
                          v.optional(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.nullable(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer', minimum: 0 }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                  v.minValue(0),
                                ),
                              ),
                            ),
                            '0',
                          ),
                          v.metadata({ default: 0 }),
                        ),
                        source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
                        frame: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                        attributes: v.optional(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.object({
                                spec_id: v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                                value: v.pipe(v.string(), v.maxCodePoints(4096)),
                              }),
                            ),
                          ),
                          [],
                        ),
                        shapes: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.object({
                              type: ShapeTypeSchema,
                              occluded: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                  v.transform((input) =>
                                    /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  ),
                                ),
                                'false',
                              ),
                              outside: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                  v.transform((input) =>
                                    /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  ),
                                ),
                                'false',
                              ),
                              z_order: v.pipe(
                                v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({ type: 'integer' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.safeInteger(),
                                  ),
                                  '0',
                                ),
                                v.metadata({ default: 0 }),
                              ),
                              rotation: v.pipe(
                                v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                    v.minValue(0),
                                    v.maxValue(360),
                                  ),
                                  '0',
                                ),
                                v.metadata({ default: 0 }),
                              ),
                              points: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  ),
                                  v.array(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                      v.metadata({ type: 'number' }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.finite(),
                                    ),
                                  ),
                                ),
                              ),
                              attributes: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  ),
                                  v.array(
                                    v.object({
                                      spec_id: v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                        v.metadata({ type: 'integer' }),
                                        v.transform((input) => Number(input)),
                                        v.number(),
                                        v.safeInteger(),
                                      ),
                                      value: v.pipe(v.string(), v.maxCodePoints(4096)),
                                    }),
                                  ),
                                ),
                                [],
                              ),
                              id: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({ type: 'integer' }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                    ),
                                  ),
                                ),
                              ),
                              frame: v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer', minimum: 0 }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                                v.minValue(0),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                  ),
                ),
              }),
            ),
          ),
          [],
        ),
        intervals: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.object({
                id: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                    ),
                  ),
                ),
                label_id: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(0),
                ),
                group: v.pipe(
                  v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                      ),
                    ),
                    '0',
                  ),
                  v.metadata({ default: 0 }),
                ),
                source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
                attributes: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.object({
                        spec_id: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        value: v.pipe(v.string(), v.maxCodePoints(4096)),
                      }),
                    ),
                  ),
                  [],
                ),
                score: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      v.metadata({ type: 'number', minimum: 0, maximum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.finite(),
                      v.minValue(0),
                      v.maxValue(1),
                    ),
                    '1',
                  ),
                  v.metadata({ default: 1 }),
                ),
                start: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 0 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(0),
                  ),
                  v.description('Must be within the task frame bounds.'),
                ),
                stop: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 0 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(0),
                      ),
                    ),
                  ),
                  v.description(
                    'Exclusive interval end. May be one greater than the task stop frame.',
                  ),
                ),
              }),
            ),
          ),
          [],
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
          content: { 'application/vnd.cvat+json': { schema: resolver(v.file()) } },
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
          content: { 'application/vnd.cvat+json': { schema: resolver(v.file()) } },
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        index: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        number: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        quality: v.optional(v.picklist(['compressed', 'original'])),
        type: v.picklist(['chunk', 'context_image', 'frame']),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        cloud_storage_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        filename: v.optional(v.string()),
        format: v.string(),
        location: v.optional(v.picklist(['cloud_storage', 'local'])),
        save_images: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ prefer: v.string() }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.partial(
        v.object({
          color: v.string(),
          filter: v.string(),
          job_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          name: v.string(),
          org: v.string(),
          org_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          parent: v.string(),
          parent_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          project_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          sort: v.string(),
          task_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          type: v.picklist([
            'any',
            'cuboid',
            'ellipse',
            'mask',
            'points',
            'polygon',
            'polyline',
            'rectangle',
            'skeleton',
            'interval',
            'tag',
          ]),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-organization': v.string() }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(v.object({})) } },
          description: 'Information about the function',
        },
      },
    }),
    validator(
      'param',
      v.object({ func_id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/)) }),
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
      v.object({ func_id: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/)) }),
    ),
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
            'application/vnd.cvat+json': { schema: resolver(v.array(FunctionCallSchema)) },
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
      v.partial(
        v.object({
          org: v.string(),
          org_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-organization': v.string() }))),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
      v.partial(
        v.object({
          filter: v.string(),
          org: v.string(),
          org_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          role: v.picklist(['worker', 'supervisor', 'maintainer', 'owner']),
          search: v.string(),
          sort: v.string(),
          user: v.string(),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-organization': v.string() }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.partial(
        v.object({
          filter: v.string(),
          name: v.string(),
          owner: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          slug: v.string(),
          sort: v.string(),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.partial(
        v.object({
          assignee: v.string(),
          filter: v.string(),
          name: v.string(),
          org: v.string(),
          org_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          owner: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          sort: v.string(),
          status: v.picklist(['annotation', 'validation', 'completed']),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-organization': v.string() }))),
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
      v.partial(
        v.object({
          org: v.string(),
          org_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-organization': v.string() }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        cloud_storage_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        filename: v.optional(v.string()),
        lightweight: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        location: v.optional(v.picklist(['cloud_storage', 'local'])),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          cloud_storage_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          filename: v.string(),
          format: v.string(),
          location: v.picklist(['cloud_storage', 'local']),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        cloud_storage_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        filename: v.optional(v.string()),
        format: v.string(),
        location: v.optional(v.picklist(['cloud_storage', 'local'])),
        save_images: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ prefer: v.string() }))),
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
      v.object({
        cloud_storage_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        filename: v.optional(v.string()),
        location: v.optional(v.picklist(['cloud_storage', 'local']), 'local'),
        org: v.optional(v.string()),
        org_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-organization': v.string() }))),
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
      v.partial(
        v.object({
          filter: v.string(),
          frame: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          job_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          org: v.string(),
          org_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          project_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          report_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          severity: v.literal('error'),
          sort: v.string(),
          task_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          type: v.picklist([
            'missing_annotation',
            'extra_annotation',
            'mismatching_label',
            'mismatching_direction',
            'mismatching_attributes',
            'mismatching_groups',
            'covered_annotation',
          ]),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-organization': v.string() }))),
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
      v.object({
        filter: v.optional(v.string()),
        include_legacy: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        job_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        org: v.optional(v.string()),
        org_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        parent_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        project_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.string()),
        target: v.optional(v.picklist(['job', 'project', 'task'])),
        task_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-organization': v.string() }))),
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
    validator('query', v.partial(v.object({ rq_id: v.string() }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(v.file()) } },
          description: 'ZIP archive with per-requirement confusion matrices',
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
            'text/csv': { schema: resolver(v.file()) },
          },
          description: 'JSON confusion matrix for the requested quality requirement',
        },
        '404': { description: 'Requirement confusion matrix was not found' },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        format: v.optional(v.picklist(['csv', 'json']), 'json'),
        requirement: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(v.file()) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.object({ format: v.optional(v.literal('json'), 'json') })),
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
      v.partial(
        v.object({
          filter: v.string(),
          inherit: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          org: v.string(),
          org_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          parent_type: v.picklist(['project', 'task']),
          project_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.string(),
          task_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-organization': v.string() }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.partial(
        v.object({
          annotation_type: v.picklist([
            'tag',
            'rectangle',
            'skeleton',
            'skeleton_keypoint',
            'points',
            'polyline',
            'mask',
            'polygon',
            'ellipse',
          ]),
          enabled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          filter: v.string(),
          org: v.string(),
          org_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          project_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          settings_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.string(),
          task_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-organization': v.string() }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
            'application/vnd.cvat+json': { schema: resolver(v.array(QualityRequirementSchema)) },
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
      v.partial(
        v.object({
          action: v.string(),
          filter: v.string(),
          format: v.string(),
          job_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          org: v.string(),
          org_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          project_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.string(),
          status: v.picklist(['queued', 'started', 'failed', 'finished']),
          subresource: v.string(),
          target: v.string(),
          task_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(RequestSchema) } },
          description: '',
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
            'application/vnd.oai.openapi': { schema: resolver(v.object({})) },
            'application/yaml': { schema: resolver(v.object({})) },
            'application/vnd.oai.openapi+json': { schema: resolver(v.object({})) },
            'application/json': { schema: resolver(v.object({})) },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          lang: v.picklist([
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
          ]),
          scheme: v.picklist(['json', 'yaml']),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(v.array(FileInfoSchema)) } },
          description: '',
        },
      },
    }),
    validator('query', v.partial(v.object({ directory: v.string(), search: v.string() }))),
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
      v.partial(
        v.object({
          assignee: v.string(),
          dimension: v.picklist(['1d', '2d', '3d']),
          filter: v.string(),
          media_type: v.picklist(['image', 'point_cloud', 'audio']),
          mode: v.picklist(['annotation', 'interpolation']),
          name: v.string(),
          org: v.string(),
          org_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          owner: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          project_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          project_name: v.string(),
          search: v.string(),
          sort: v.string(),
          status: v.picklist(['annotation', 'validation', 'completed']),
          subset: v.string(),
          tracker_link: v.string(),
          validation_mode: v.picklist(['gt', 'gt_pool']),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-organization': v.string() }))),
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
      v.partial(
        v.object({
          org: v.string(),
          org_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-organization': v.string() }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', LabeledDataRequestSchema),
    validator(
      'form',
      v.object({
        version: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.object({
                id: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                    ),
                  ),
                ),
                label_id: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(0),
                ),
                group: v.pipe(
                  v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                      ),
                    ),
                    '0',
                  ),
                  v.metadata({ default: 0 }),
                ),
                source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
                frame: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(0),
                ),
                attributes: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.object({
                        spec_id: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        value: v.pipe(v.string(), v.maxCodePoints(4096)),
                      }),
                    ),
                  ),
                  [],
                ),
              }),
            ),
          ),
          [],
        ),
        shapes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.object({
                type: ShapeTypeSchema,
                occluded: v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  'false',
                ),
                outside: v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  'false',
                ),
                z_order: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    '0',
                  ),
                  v.metadata({ default: 0 }),
                ),
                rotation: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.finite(),
                      v.minValue(0),
                      v.maxValue(360),
                    ),
                    '0',
                  ),
                  v.metadata({ default: 0 }),
                ),
                points: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                    ),
                  ),
                ),
                id: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                    ),
                  ),
                ),
                label_id: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(0),
                ),
                group: v.pipe(
                  v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                      ),
                    ),
                    '0',
                  ),
                  v.metadata({ default: 0 }),
                ),
                source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
                frame: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(0),
                ),
                attributes: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.object({
                        spec_id: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        value: v.pipe(v.string(), v.maxCodePoints(4096)),
                      }),
                    ),
                  ),
                  [],
                ),
                score: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      v.metadata({ type: 'number', minimum: 0, maximum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.finite(),
                      v.minValue(0),
                      v.maxValue(1),
                    ),
                    '1',
                  ),
                  v.metadata({ default: 1 }),
                ),
                elements: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.object({
                        type: ShapeTypeSchema,
                        occluded: v.optional(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          'false',
                        ),
                        outside: v.optional(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          'false',
                        ),
                        z_order: v.pipe(
                          v.optional(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                            '0',
                          ),
                          v.metadata({ default: 0 }),
                        ),
                        rotation: v.pipe(
                          v.optional(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                              v.minValue(0),
                              v.maxValue(360),
                            ),
                            '0',
                          ),
                          v.metadata({ default: 0 }),
                        ),
                        points: v.optional(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({ type: 'number' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                              ),
                            ),
                          ),
                        ),
                        id: v.optional(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                        ),
                        label_id: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                        group: v.pipe(
                          v.optional(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.nullable(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer', minimum: 0 }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                  v.minValue(0),
                                ),
                              ),
                            ),
                            '0',
                          ),
                          v.metadata({ default: 0 }),
                        ),
                        source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
                        frame: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                        attributes: v.optional(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.object({
                                spec_id: v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                                value: v.pipe(v.string(), v.maxCodePoints(4096)),
                              }),
                            ),
                          ),
                          [],
                        ),
                        score: v.pipe(
                          v.optional(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number', minimum: 0, maximum: 1 }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                              v.minValue(0),
                              v.maxValue(1),
                            ),
                            '1',
                          ),
                          v.metadata({ default: 1 }),
                        ),
                      }),
                    ),
                  ),
                ),
              }),
            ),
          ),
          [],
        ),
        tracks: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.object({
                id: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                    ),
                  ),
                ),
                label_id: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(0),
                ),
                group: v.pipe(
                  v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                      ),
                    ),
                    '0',
                  ),
                  v.metadata({ default: 0 }),
                ),
                source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
                frame: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(0),
                ),
                attributes: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.object({
                        spec_id: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        value: v.pipe(v.string(), v.maxCodePoints(4096)),
                      }),
                    ),
                  ),
                  [],
                ),
                shapes: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.object({
                      type: ShapeTypeSchema,
                      occluded: v.optional(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        'false',
                      ),
                      outside: v.optional(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        'false',
                      ),
                      z_order: v.pipe(
                        v.optional(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                          '0',
                        ),
                        v.metadata({ default: 0 }),
                      ),
                      rotation: v.pipe(
                        v.optional(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                            v.minValue(0),
                            v.maxValue(360),
                          ),
                          '0',
                        ),
                        v.metadata({ default: 0 }),
                      ),
                      points: v.optional(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                            ),
                          ),
                        ),
                      ),
                      attributes: v.optional(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.object({
                              spec_id: v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                              value: v.pipe(v.string(), v.maxCodePoints(4096)),
                            }),
                          ),
                        ),
                        [],
                      ),
                      id: v.optional(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) => (input === 'null' ? null : input)),
                          v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                          ),
                        ),
                      ),
                      frame: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 0 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(0),
                      ),
                    }),
                  ),
                ),
                elements: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.object({
                        id: v.optional(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                        ),
                        label_id: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                        group: v.pipe(
                          v.optional(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.nullable(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer', minimum: 0 }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                  v.minValue(0),
                                ),
                              ),
                            ),
                            '0',
                          ),
                          v.metadata({ default: 0 }),
                        ),
                        source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
                        frame: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                        attributes: v.optional(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.object({
                                spec_id: v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                                value: v.pipe(v.string(), v.maxCodePoints(4096)),
                              }),
                            ),
                          ),
                          [],
                        ),
                        shapes: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.object({
                              type: ShapeTypeSchema,
                              occluded: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                  v.transform((input) =>
                                    /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  ),
                                ),
                                'false',
                              ),
                              outside: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                  v.transform((input) =>
                                    /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  ),
                                ),
                                'false',
                              ),
                              z_order: v.pipe(
                                v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({ type: 'integer' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.safeInteger(),
                                  ),
                                  '0',
                                ),
                                v.metadata({ default: 0 }),
                              ),
                              rotation: v.pipe(
                                v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                    v.minValue(0),
                                    v.maxValue(360),
                                  ),
                                  '0',
                                ),
                                v.metadata({ default: 0 }),
                              ),
                              points: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  ),
                                  v.array(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                      v.metadata({ type: 'number' }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.finite(),
                                    ),
                                  ),
                                ),
                              ),
                              attributes: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  ),
                                  v.array(
                                    v.object({
                                      spec_id: v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                        v.metadata({ type: 'integer' }),
                                        v.transform((input) => Number(input)),
                                        v.number(),
                                        v.safeInteger(),
                                      ),
                                      value: v.pipe(v.string(), v.maxCodePoints(4096)),
                                    }),
                                  ),
                                ),
                                [],
                              ),
                              id: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({ type: 'integer' }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                    ),
                                  ),
                                ),
                              ),
                              frame: v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer', minimum: 0 }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                                v.minValue(0),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                  ),
                ),
              }),
            ),
          ),
          [],
        ),
        intervals: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.object({
                id: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                    ),
                  ),
                ),
                label_id: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(0),
                ),
                group: v.pipe(
                  v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                      ),
                    ),
                    '0',
                  ),
                  v.metadata({ default: 0 }),
                ),
                source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
                attributes: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.object({
                        spec_id: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        value: v.pipe(v.string(), v.maxCodePoints(4096)),
                      }),
                    ),
                  ),
                  [],
                ),
                score: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      v.metadata({ type: 'number', minimum: 0, maximum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.finite(),
                      v.minValue(0),
                      v.maxValue(1),
                    ),
                    '1',
                  ),
                  v.metadata({ default: 1 }),
                ),
                start: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 0 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(0),
                  ),
                  v.description('Must be within the task frame bounds.'),
                ),
                stop: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 0 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(0),
                      ),
                    ),
                  ),
                  v.description(
                    'Exclusive interval end. May be one greater than the task stop frame.',
                  ),
                ),
              }),
            ),
          ),
          [],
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        cloud_storage_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        filename: v.optional(v.string()),
        format: v.optional(v.string()),
        import_mode: v.optional(v.picklist(['append', 'replace']), 'replace'),
        location: v.optional(v.picklist(['cloud_storage', 'local'])),
        use_default_location: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.object({ action: v.picklist(['create', 'delete', 'update']) })),
    validator('json', PatchedLabeledDataRequestSchema),
    validator(
      'form',
      v.object({
        version: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.object({
                id: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                    ),
                  ),
                ),
                label_id: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(0),
                ),
                group: v.pipe(
                  v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                      ),
                    ),
                    '0',
                  ),
                  v.metadata({ default: 0 }),
                ),
                source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
                frame: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(0),
                ),
                attributes: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.object({
                        spec_id: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        value: v.pipe(v.string(), v.maxCodePoints(4096)),
                      }),
                    ),
                  ),
                  [],
                ),
              }),
            ),
          ),
          [],
        ),
        shapes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.object({
                type: ShapeTypeSchema,
                occluded: v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  'false',
                ),
                outside: v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  'false',
                ),
                z_order: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    '0',
                  ),
                  v.metadata({ default: 0 }),
                ),
                rotation: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.finite(),
                      v.minValue(0),
                      v.maxValue(360),
                    ),
                    '0',
                  ),
                  v.metadata({ default: 0 }),
                ),
                points: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                    ),
                  ),
                ),
                id: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                    ),
                  ),
                ),
                label_id: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(0),
                ),
                group: v.pipe(
                  v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                      ),
                    ),
                    '0',
                  ),
                  v.metadata({ default: 0 }),
                ),
                source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
                frame: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(0),
                ),
                attributes: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.object({
                        spec_id: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        value: v.pipe(v.string(), v.maxCodePoints(4096)),
                      }),
                    ),
                  ),
                  [],
                ),
                score: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      v.metadata({ type: 'number', minimum: 0, maximum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.finite(),
                      v.minValue(0),
                      v.maxValue(1),
                    ),
                    '1',
                  ),
                  v.metadata({ default: 1 }),
                ),
                elements: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.object({
                        type: ShapeTypeSchema,
                        occluded: v.optional(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          'false',
                        ),
                        outside: v.optional(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          'false',
                        ),
                        z_order: v.pipe(
                          v.optional(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                            '0',
                          ),
                          v.metadata({ default: 0 }),
                        ),
                        rotation: v.pipe(
                          v.optional(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                              v.minValue(0),
                              v.maxValue(360),
                            ),
                            '0',
                          ),
                          v.metadata({ default: 0 }),
                        ),
                        points: v.optional(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({ type: 'number' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                              ),
                            ),
                          ),
                        ),
                        id: v.optional(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                        ),
                        label_id: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                        group: v.pipe(
                          v.optional(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.nullable(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer', minimum: 0 }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                  v.minValue(0),
                                ),
                              ),
                            ),
                            '0',
                          ),
                          v.metadata({ default: 0 }),
                        ),
                        source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
                        frame: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                        attributes: v.optional(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.object({
                                spec_id: v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                                value: v.pipe(v.string(), v.maxCodePoints(4096)),
                              }),
                            ),
                          ),
                          [],
                        ),
                        score: v.pipe(
                          v.optional(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number', minimum: 0, maximum: 1 }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                              v.minValue(0),
                              v.maxValue(1),
                            ),
                            '1',
                          ),
                          v.metadata({ default: 1 }),
                        ),
                      }),
                    ),
                  ),
                ),
              }),
            ),
          ),
          [],
        ),
        tracks: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.object({
                id: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                    ),
                  ),
                ),
                label_id: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(0),
                ),
                group: v.pipe(
                  v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                      ),
                    ),
                    '0',
                  ),
                  v.metadata({ default: 0 }),
                ),
                source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
                frame: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(0),
                ),
                attributes: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.object({
                        spec_id: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        value: v.pipe(v.string(), v.maxCodePoints(4096)),
                      }),
                    ),
                  ),
                  [],
                ),
                shapes: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.object({
                      type: ShapeTypeSchema,
                      occluded: v.optional(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        'false',
                      ),
                      outside: v.optional(
                        v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        'false',
                      ),
                      z_order: v.pipe(
                        v.optional(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                          '0',
                        ),
                        v.metadata({ default: 0 }),
                      ),
                      rotation: v.pipe(
                        v.optional(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                            v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.finite(),
                            v.minValue(0),
                            v.maxValue(360),
                          ),
                          '0',
                        ),
                        v.metadata({ default: 0 }),
                      ),
                      points: v.optional(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                            ),
                          ),
                        ),
                      ),
                      attributes: v.optional(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.object({
                              spec_id: v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                              value: v.pipe(v.string(), v.maxCodePoints(4096)),
                            }),
                          ),
                        ),
                        [],
                      ),
                      id: v.optional(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) => (input === 'null' ? null : input)),
                          v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                              v.metadata({ type: 'integer' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.safeInteger(),
                            ),
                          ),
                        ),
                      ),
                      frame: v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 0 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(0),
                      ),
                    }),
                  ),
                ),
                elements: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.object({
                        id: v.optional(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) => (input === 'null' ? null : input)),
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                            ),
                          ),
                        ),
                        label_id: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                        group: v.pipe(
                          v.optional(
                            v.pipe(
                              v.unknown(),
                              v.transform((input) => (input === 'null' ? null : input)),
                              v.nullable(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer', minimum: 0 }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                  v.minValue(0),
                                ),
                              ),
                            ),
                            '0',
                          ),
                          v.metadata({ default: 0 }),
                        ),
                        source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
                        frame: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                        attributes: v.optional(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.object({
                                spec_id: v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                                value: v.pipe(v.string(), v.maxCodePoints(4096)),
                              }),
                            ),
                          ),
                          [],
                        ),
                        shapes: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.object({
                              type: ShapeTypeSchema,
                              occluded: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                  v.transform((input) =>
                                    /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  ),
                                ),
                                'false',
                              ),
                              outside: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                  v.transform((input) =>
                                    /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  ),
                                ),
                                'false',
                              ),
                              z_order: v.pipe(
                                v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                                    v.metadata({ type: 'integer' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.safeInteger(),
                                  ),
                                  '0',
                                ),
                                v.metadata({ default: 0 }),
                              ),
                              rotation: v.pipe(
                                v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                    v.minValue(0),
                                    v.maxValue(360),
                                  ),
                                  '0',
                                ),
                                v.metadata({ default: 0 }),
                              ),
                              points: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  ),
                                  v.array(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                      v.metadata({ type: 'number' }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.finite(),
                                    ),
                                  ),
                                ),
                              ),
                              attributes: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  ),
                                  v.array(
                                    v.object({
                                      spec_id: v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                                        v.metadata({ type: 'integer' }),
                                        v.transform((input) => Number(input)),
                                        v.number(),
                                        v.safeInteger(),
                                      ),
                                      value: v.pipe(v.string(), v.maxCodePoints(4096)),
                                    }),
                                  ),
                                ),
                                [],
                              ),
                              id: v.optional(
                                v.pipe(
                                  v.unknown(),
                                  v.transform((input) => (input === 'null' ? null : input)),
                                  v.nullable(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                                      v.metadata({ type: 'integer' }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.safeInteger(),
                                    ),
                                  ),
                                ),
                              ),
                              frame: v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer', minimum: 0 }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                                v.minValue(0),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                  ),
                ),
              }),
            ),
          ),
          [],
        ),
        intervals: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.object({
                id: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                    ),
                  ),
                ),
                label_id: v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 0 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(0),
                ),
                group: v.pipe(
                  v.optional(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 0 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(0),
                        ),
                      ),
                    ),
                    '0',
                  ),
                  v.metadata({ default: 0 }),
                ),
                source: v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'manual'),
                attributes: v.optional(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.object({
                        spec_id: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        value: v.pipe(v.string(), v.maxCodePoints(4096)),
                      }),
                    ),
                  ),
                  [],
                ),
                score: v.pipe(
                  v.optional(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      v.metadata({ type: 'number', minimum: 0, maximum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.finite(),
                      v.minValue(0),
                      v.maxValue(1),
                    ),
                    '1',
                  ),
                  v.metadata({ default: 1 }),
                ),
                start: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 0 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(0),
                  ),
                  v.description('Must be within the task frame bounds.'),
                ),
                stop: v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 0 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(0),
                      ),
                    ),
                  ),
                  v.description(
                    'Exclusive interval end. May be one greater than the task stop frame.',
                  ),
                ),
              }),
            ),
          ),
          [],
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        cloud_storage_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        filename: v.optional(v.string()),
        lightweight: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        location: v.optional(v.picklist(['cloud_storage', 'local'])),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        number: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        quality: v.optional(v.picklist(['compressed', 'original'])),
        type: v.picklist(['chunk', 'context_image', 'frame']),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'upload-finish': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'upload-multiple': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'upload-start': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('json', DataRequestSchema),
    validator(
      'form',
      v.pipe(
        v.object({
          chunk_size: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(0),
                    v.maxValue(2147483647),
                  ),
                ),
              ),
              v.description('Maximum number of frames per chunk'),
            ),
          ),
          image_quality: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              v.description(
                'Image quality to use during annotation, required for image and video-based tasks',
              ),
            ),
          ),
          start_frame: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(2147483647),
              ),
              v.description('First frame index'),
            ),
          ),
          stop_frame: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
                v.maxValue(2147483647),
              ),
              v.description('Last frame index'),
            ),
          ),
          frame_filter: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(256)),
              v.description("Frame filter. The only supported syntax is: 'step=N'"),
            ),
          ),
          client_files: v.pipe(
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.file()),
              ),
              [],
            ),
            v.description(
              '\nUploaded files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
            ),
          ),
          server_files: v.pipe(
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
              ),
              [],
            ),
            v.description(
              '\nPaths to files from a file share mounted on the server, or from a cloud storage.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
            ),
          ),
          remote_files: v.pipe(
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
              ),
              [],
            ),
            v.description(
              '\nDirect download URLs for files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
            ),
          ),
          use_zip_chunks: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description(
              'When true, video chunks will be represented as zip archives with decoded video frames.\nWhen false, video chunks are represented as video segments\n',
            ),
          ),
          server_files_exclude: v.pipe(
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
              ),
              [],
            ),
            v.description(
              "Paths to files and directories from a file share mounted on the server, or from a cloud storage\nthat should be excluded from the directories specified in server_files.\nThis option cannot be used together with filename_pattern.\nThe server_files_exclude parameter cannot be used to exclude a part of dataset from an archive.\n\nExamples:\n\nExclude all files from subfolder 'sub/sub_1/sub_2'and single file 'sub/image.jpg' from specified folder:\nserver_files = ['sub/'], server_files_exclude = ['sub/sub_1/sub_2/', 'sub/image.jpg']\n\nExclude all cloud storage files with prefix 'sub' from the content of manifest file:\nserver_files = ['manifest.jsonl'], server_files_exclude = ['sub/']\n",
            ),
          ),
          cloud_storage_id: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                ),
              ),
              v.description(
                'If not null, the files referenced by server_files will be retrieved\nfrom the cloud storage with the specified ID.\nThe cloud storages applicable depend on the context.\nIn the user sandbox, only the user sandbox cloud storages can be used.\nIn an organization, only the organization cloud storages can be used.\n',
              ),
              v.metadata({ writeOnly: true }),
            ),
          ),
          use_cache: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description(
              'Enable or disable task data chunk caching for the task.\nRead more: https://docs.cvat.ai/docs/manual/advanced/data_on_fly/\n',
            ),
          ),
          copy_data: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description(
              'Copy data from the server file share to CVAT during the task creation.\nThis will create a copy of the data, making the server independent from\nthe file share availability\n',
            ),
          ),
          storage_method: v.optional(StorageMethodSchema),
          sorting_method: v.optional(SortingMethodSchema),
          filename_pattern: v.optional(
            v.pipe(
              v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
              v.description(
                'A filename filter for cloud storage files\nlisted in the manifest. Supports fnmatch wildcards.\nRead more: https://docs.python.org/3/library/fnmatch.html\n',
              ),
            ),
          ),
          job_file_mapping: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
                  ),
                ),
              ),
              v.description(
                '\nRepresents a file-to-job mapping.\nUseful to specify a custom job configuration during task creation.\nThis option is not compatible with most other job split-related options.\nFiles in the jobs must not overlap or repeat.\nJob file mapping files must be a subset of the input files.\nIf directories are specified in server_files, all files obtained by recursive search\nin the specified directories will be used as input files.\nIn case of missing items in the input files, an error will be raised.\n\nExample:\n[\n\n    ["file1.jpg", "file2.jpg"], # job #1 files\n    ["file3.png"], # job #2 files\n    ["file4.jpg", "file5.png", "file6.bmp"], # job #3 files\n]\n',
              ),
              v.metadata({ writeOnly: true }),
            ),
          ),
          upload_file_order: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
              ),
              v.description(
                'Allows to specify file order for client_file uploads.\nOnly valid with the "predefined" sorting method selected.\n\nTo state that the input files are sent in the correct order,\npass an empty list.\n\nIf you want to send files in an arbitrary order\nand reorder them afterwards on the server,\npass the list of file names in the required order.\n',
              ),
              v.metadata({ writeOnly: true }),
            ),
          ),
          validation_params: v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.object({
                  mode: ValidationModeSchema,
                  frame_selection_method: v.optional(FrameSelectionMethodSchema),
                  random_seed: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 0 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(0),
                      ),
                      v.description(
                        'The seed value for the random number generator.\nThe same value will produce the same frame sets.\nApplicable only to random frame selection methods.\nBy default, a random value is used.\n',
                      ),
                    ),
                  ),
                  frames: v.optional(
                    v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
                      ),
                      v.description(
                        'The list of file names to be included in the validation set.\nApplicable only to the "manual" frame selection method.\nCan only be used for images.\n',
                      ),
                      v.metadata({ writeOnly: true }),
                    ),
                  ),
                  frame_count: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 1 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(1),
                      ),
                      v.description(
                        'The number of frames to be included in the validation set.\nApplicable only to the "random_uniform" frame selection method\n',
                      ),
                    ),
                  ),
                  frame_share: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description(
                        'The share of frames to be included in the validation set.\nApplicable only to the "random_uniform" frame selection method\n',
                      ),
                    ),
                  ),
                  frames_per_job_count: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 1 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(1),
                      ),
                      v.description(
                        'The number of frames to be included in the validation set from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
                      ),
                    ),
                  ),
                  frames_per_job_share: v.optional(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.description(
                        'The share of frames to be included in the validation set from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
                      ),
                    ),
                  ),
                }),
              ),
            ),
          ),
        }),
        v.description(
          'Read more about parameters here:\nhttps://docs.cvat.ai/docs/manual/basics/create-annotation-task/#advanced-configuration',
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
          content: { 'application/vnd.cvat+json': { schema: resolver(DataMetaReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        cloud_storage_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        filename: v.optional(v.string()),
        format: v.string(),
        location: v.optional(v.picklist(['cloud_storage', 'local'])),
        save_images: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ prefer: v.string() }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        cloud_storage_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        filename: v.optional(v.string()),
        location: v.optional(v.picklist(['cloud_storage', 'local']), 'local'),
        org: v.optional(v.string()),
        org_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-organization': v.string() }))),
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
      v.partial(
        v.object({
          filter: v.string(),
          first_name: v.string(),
          is_active: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          last_name: v.string(),
          org: v.string(),
          org_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          sort: v.string(),
          username: v.string(),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-organization': v.string() }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          org: v.string(),
          org_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-organization': v.string() }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.partial(
        v.object({
          filter: v.string(),
          org: v.string(),
          org_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          owner: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          project_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
          sort: v.string(),
          target_url: v.string(),
          type: v.picklist(['organization', 'project', 'server']),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-organization': v.string() }))),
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
      v.partial(
        v.object({
          org: v.string(),
          org_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-organization': v.string() }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(WebhookDeliveryReadSchema) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      v.object({
        delivery_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        delivery_id: v.pipe(v.string(), v.regex(/^\d+$/)),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
    validator(
      'query',
      v.object({
        type: v.optional(v.picklist(['all', 'organization', 'project', 'server']), 'all'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
