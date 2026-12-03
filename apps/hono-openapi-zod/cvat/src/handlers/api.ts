import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        guide_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        file: z.file().meta({ writeOnly: true }),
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
    validator('param', z.object({ uuid: z.uuid() })),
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
    validator('param', z.object({ uuid: z.uuid() })),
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
      z.object({
        filter: z.string().exactOptional(),
        name: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        read_only: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        credentials_type: z
          .enum([
            'KEY_SECRET_KEY_PAIR',
            'ACCOUNT_NAME_TOKEN_PAIR',
            'KEY_FILE_PATH',
            'ANONYMOUS_ACCESS',
            'CONNECTION_STRING',
          ])
          .exactOptional(),
        filter: z.string().exactOptional(),
        name: z.string().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        owner: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        provider_type: z
          .enum(['AWS_S3_BUCKET', 'AZURE_CONTAINER', 'GOOGLE_CLOUD_STORAGE'])
          .exactOptional(),
        resource: z.string().exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-organization': z.string().exactOptional() })),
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
      z.object({
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-organization': z.string().exactOptional() })),
    validator('json', CloudStorageWriteRequestSchema),
    validator(
      'form',
      z.object({
        provider_type: ProviderTypeEnumSchema,
        resource: z.string().min(1).max(222),
        display_name: z.string().min(1).max(63),
        owner: BasicUserRequestSchema.exactOptional(),
        credentials_type: CredentialsTypeEnumSchema,
        session_token: z.string().max(440).exactOptional(),
        account_name: z.string().max(24).exactOptional(),
        key: z.string().max(40).exactOptional(),
        secret_key: z.string().max(64).exactOptional(),
        connection_string: z.string().max(1024).exactOptional(),
        key_file: z.file().exactOptional(),
        specific_attributes: z.string().max(1024).exactOptional(),
        description: z.string().exactOptional(),
        manifests: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().min(1).max(1024)),
          )
          .default([])
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', PatchedCloudStorageWriteRequestSchema),
    validator(
      'form',
      z.object({
        provider_type: ProviderTypeEnumSchema.exactOptional(),
        resource: z.string().min(1).max(222).exactOptional(),
        display_name: z.string().min(1).max(63).exactOptional(),
        owner: BasicUserRequestSchema.exactOptional(),
        credentials_type: CredentialsTypeEnumSchema.exactOptional(),
        session_token: z.string().max(440).exactOptional(),
        account_name: z.string().max(24).exactOptional(),
        key: z.string().max(40).exactOptional(),
        secret_key: z.string().max(64).exactOptional(),
        connection_string: z.string().max(1024).exactOptional(),
        key_file: z.file().exactOptional(),
        specific_attributes: z.string().max(1024).exactOptional(),
        description: z.string().exactOptional(),
        manifests: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().min(1).max(1024)),
          )
          .default([])
          .exactOptional(),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(z.string()) } },
          description: 'Cloud Storage actions (GET | PUT | DELETE)',
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        manifest_path: z.string().exactOptional(),
        next_token: z.string().exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        prefix: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
              schema: resolver(z.enum(['AVAILABLE', 'NOT_FOUND', 'FORBIDDEN'])),
            },
          },
          description: 'Cloud Storage Status',
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        filter: z.string().exactOptional(),
        frame_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        issue_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        job_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        owner: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-organization': z.string().exactOptional() })),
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
      z.object({
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-organization': z.string().exactOptional() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        filter: z.string().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        task_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-organization': z.string().exactOptional() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        action: z.literal('download').exactOptional(),
        filename: z.string().exactOptional(),
        from: z.iso.datetime({ offset: true }).exactOptional(),
        job_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        project_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        query_id: z.string().exactOptional(),
        task_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
        user_id: z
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
      z.object({
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-organization': z.string().exactOptional() })),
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
      z.object({
        cloud_storage_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filename: z.string().exactOptional(),
        from: z.iso.datetime({ offset: true }).exactOptional(),
        job_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        location: z.enum(['cloud_storage', 'local']).exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        project_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        task_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
        user_id: z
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
      z.object({
        filter: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        accepted: z.stringbool().exactOptional(),
        filter: z.string().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        owner: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-organization': z.string().exactOptional() })),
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
      z.object({
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-organization': z.string().exactOptional() })),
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
    validator('param', z.object({ key: z.string() })),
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
    validator('param', z.object({ key: z.string() })),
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
    validator('param', z.object({ key: z.string() })),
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
    validator('param', z.object({ key: z.string() })),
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
    validator('param', z.object({ key: z.string() })),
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
      z.object({
        assignee: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        frame_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        job_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        owner: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resolved: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        task_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-organization': z.string().exactOptional() })),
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
      z.object({
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-organization': z.string().exactOptional() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        assignee: z.string().exactOptional(),
        dimension: z.enum(['1d', '2d', '3d']).exactOptional(),
        filter: z.string().exactOptional(),
        media_type: z.enum(['image', 'point_cloud', 'audio']).exactOptional(),
        mode: z.enum(['annotation', 'interpolation']).exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        parent_job_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        project_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        project_name: z.string().exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        stage: z.enum(['annotation', 'validation', 'acceptance']).exactOptional(),
        state: z.enum(['new', 'in progress', 'completed', 'rejected']).exactOptional(),
        task_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        task_name: z.string().exactOptional(),
        type: z.enum(['annotation', 'ground_truth', 'replica']).exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-organization': z.string().exactOptional() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        action: z.string().exactOptional(),
        cloud_storage_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filename: z.string().exactOptional(),
        format: z.string().exactOptional(),
        location: z.enum(['cloud_storage', 'local']).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', LabeledDataRequestSchema),
    validator(
      'form',
      z.object({
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                label_id: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                group: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      )
                      .nullable()
                      .default(0),
                  )
                  .exactOptional(),
                source: z.string().min(1).default('manual').exactOptional(),
                frame: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                attributes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        spec_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        value: z.string().max(4096),
                      }),
                    ),
                  )
                  .default([])
                  .exactOptional(),
              }),
            ),
          )
          .default([])
          .exactOptional(),
        shapes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                type: ShapeTypeSchema,
                occluded: z.stringbool().default(false).exactOptional(),
                outside: z.stringbool().default(false).exactOptional(),
                z_order: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .default(0)
                  .exactOptional(),
                rotation: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number().min(0).max(360),
                  )
                  .default(0)
                  .exactOptional(),
                points: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      ),
                    ),
                  )
                  .exactOptional(),
                id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                label_id: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                group: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      )
                      .nullable()
                      .default(0),
                  )
                  .exactOptional(),
                source: z.string().min(1).default('manual').exactOptional(),
                frame: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                attributes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        spec_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        value: z.string().max(4096),
                      }),
                    ),
                  )
                  .default([])
                  .exactOptional(),
                score: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number().min(0).max(1),
                  )
                  .default(1)
                  .exactOptional(),
                elements: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        type: ShapeTypeSchema,
                        occluded: z.stringbool().default(false).exactOptional(),
                        outside: z.stringbool().default(false).exactOptional(),
                        z_order: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .default(0)
                          .exactOptional(),
                        rotation: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().min(0).max(360),
                          )
                          .default(0)
                          .exactOptional(),
                        points: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              ),
                            ),
                          )
                          .exactOptional(),
                        id: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .nullable(),
                          )
                          .exactOptional(),
                        label_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0),
                        ),
                        group: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int().min(0),
                              )
                              .nullable()
                              .default(0),
                          )
                          .exactOptional(),
                        source: z.string().min(1).default('manual').exactOptional(),
                        frame: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0),
                        ),
                        attributes: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.object({
                                spec_id: z.preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().int(),
                                ),
                                value: z.string().max(4096),
                              }),
                            ),
                          )
                          .default([])
                          .exactOptional(),
                        score: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().min(0).max(1),
                          )
                          .default(1)
                          .exactOptional(),
                      }),
                    ),
                  )
                  .exactOptional(),
              }),
            ),
          )
          .default([])
          .exactOptional(),
        tracks: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                label_id: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                group: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      )
                      .nullable()
                      .default(0),
                  )
                  .exactOptional(),
                source: z.string().min(1).default('manual').exactOptional(),
                frame: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                attributes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        spec_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        value: z.string().max(4096),
                      }),
                    ),
                  )
                  .default([])
                  .exactOptional(),
                shapes: z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.object({
                      type: ShapeTypeSchema,
                      occluded: z.stringbool().default(false).exactOptional(),
                      outside: z.stringbool().default(false).exactOptional(),
                      z_order: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        )
                        .default(0)
                        .exactOptional(),
                      rotation: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().min(0).max(360),
                        )
                        .default(0)
                        .exactOptional(),
                      points: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            ),
                          ),
                        )
                        .exactOptional(),
                      attributes: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.object({
                              spec_id: z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              ),
                              value: z.string().max(4096),
                            }),
                          ),
                        )
                        .default([])
                        .exactOptional(),
                      id: z
                        .preprocess(
                          (val) => (val === 'null' ? null : val),
                          z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            )
                            .nullable(),
                        )
                        .exactOptional(),
                      frame: z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      ),
                    }),
                  ),
                ),
                elements: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        id: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .nullable(),
                          )
                          .exactOptional(),
                        label_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0),
                        ),
                        group: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int().min(0),
                              )
                              .nullable()
                              .default(0),
                          )
                          .exactOptional(),
                        source: z.string().min(1).default('manual').exactOptional(),
                        frame: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0),
                        ),
                        attributes: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.object({
                                spec_id: z.preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().int(),
                                ),
                                value: z.string().max(4096),
                              }),
                            ),
                          )
                          .default([])
                          .exactOptional(),
                        shapes: z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.object({
                              type: ShapeTypeSchema,
                              occluded: z.stringbool().default(false).exactOptional(),
                              outside: z.stringbool().default(false).exactOptional(),
                              z_order: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().int(),
                                )
                                .default(0)
                                .exactOptional(),
                              rotation: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().min(0).max(360),
                                )
                                .default(0)
                                .exactOptional(),
                              points: z
                                .preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(
                                    z.preprocess(
                                      (val) =>
                                        typeof val === 'string' &&
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                          ? Number(val)
                                          : val,
                                      z.number(),
                                    ),
                                  ),
                                )
                                .exactOptional(),
                              attributes: z
                                .preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(
                                    z.object({
                                      spec_id: z.preprocess(
                                        (val) =>
                                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                            ? Number(val)
                                            : val,
                                        z.number().int(),
                                      ),
                                      value: z.string().max(4096),
                                    }),
                                  ),
                                )
                                .default([])
                                .exactOptional(),
                              id: z
                                .preprocess(
                                  (val) => (val === 'null' ? null : val),
                                  z
                                    .preprocess(
                                      (val) =>
                                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                          ? Number(val)
                                          : val,
                                      z.number().int(),
                                    )
                                    .nullable(),
                                )
                                .exactOptional(),
                              frame: z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int().min(0),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                  )
                  .exactOptional(),
              }),
            ),
          )
          .default([])
          .exactOptional(),
        intervals: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                label_id: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                group: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      )
                      .nullable()
                      .default(0),
                  )
                  .exactOptional(),
                source: z.string().min(1).default('manual').exactOptional(),
                attributes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        spec_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        value: z.string().max(4096),
                      }),
                    ),
                  )
                  .default([])
                  .exactOptional(),
                score: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number().min(0).max(1),
                  )
                  .default(1)
                  .exactOptional(),
                start: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0),
                  )
                  .meta({ description: 'Must be within the task frame bounds.' }),
                stop: z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(0),
                    )
                    .nullable()
                    .meta({
                      description:
                        'Exclusive interval end. May be one greater than the task stop frame.',
                    }),
                ),
              }),
            ),
          )
          .default([])
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        cloud_storage_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filename: z.string().exactOptional(),
        format: z.string().exactOptional(),
        import_mode: z.enum(['append', 'replace']).default('replace').exactOptional(),
        location: z.enum(['cloud_storage', 'local']).exactOptional(),
        use_default_location: z.stringbool().default(true).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ action: z.enum(['create', 'delete', 'update']) })),
    validator('json', PatchedLabeledDataRequestSchema),
    validator(
      'form',
      z.object({
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                label_id: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                group: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      )
                      .nullable()
                      .default(0),
                  )
                  .exactOptional(),
                source: z.string().min(1).default('manual').exactOptional(),
                frame: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                attributes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        spec_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        value: z.string().max(4096),
                      }),
                    ),
                  )
                  .default([])
                  .exactOptional(),
              }),
            ),
          )
          .default([])
          .exactOptional(),
        shapes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                type: ShapeTypeSchema,
                occluded: z.stringbool().default(false).exactOptional(),
                outside: z.stringbool().default(false).exactOptional(),
                z_order: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .default(0)
                  .exactOptional(),
                rotation: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number().min(0).max(360),
                  )
                  .default(0)
                  .exactOptional(),
                points: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      ),
                    ),
                  )
                  .exactOptional(),
                id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                label_id: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                group: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      )
                      .nullable()
                      .default(0),
                  )
                  .exactOptional(),
                source: z.string().min(1).default('manual').exactOptional(),
                frame: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                attributes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        spec_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        value: z.string().max(4096),
                      }),
                    ),
                  )
                  .default([])
                  .exactOptional(),
                score: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number().min(0).max(1),
                  )
                  .default(1)
                  .exactOptional(),
                elements: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        type: ShapeTypeSchema,
                        occluded: z.stringbool().default(false).exactOptional(),
                        outside: z.stringbool().default(false).exactOptional(),
                        z_order: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .default(0)
                          .exactOptional(),
                        rotation: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().min(0).max(360),
                          )
                          .default(0)
                          .exactOptional(),
                        points: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              ),
                            ),
                          )
                          .exactOptional(),
                        id: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .nullable(),
                          )
                          .exactOptional(),
                        label_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0),
                        ),
                        group: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int().min(0),
                              )
                              .nullable()
                              .default(0),
                          )
                          .exactOptional(),
                        source: z.string().min(1).default('manual').exactOptional(),
                        frame: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0),
                        ),
                        attributes: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.object({
                                spec_id: z.preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().int(),
                                ),
                                value: z.string().max(4096),
                              }),
                            ),
                          )
                          .default([])
                          .exactOptional(),
                        score: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().min(0).max(1),
                          )
                          .default(1)
                          .exactOptional(),
                      }),
                    ),
                  )
                  .exactOptional(),
              }),
            ),
          )
          .default([])
          .exactOptional(),
        tracks: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                label_id: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                group: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      )
                      .nullable()
                      .default(0),
                  )
                  .exactOptional(),
                source: z.string().min(1).default('manual').exactOptional(),
                frame: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                attributes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        spec_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        value: z.string().max(4096),
                      }),
                    ),
                  )
                  .default([])
                  .exactOptional(),
                shapes: z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.object({
                      type: ShapeTypeSchema,
                      occluded: z.stringbool().default(false).exactOptional(),
                      outside: z.stringbool().default(false).exactOptional(),
                      z_order: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        )
                        .default(0)
                        .exactOptional(),
                      rotation: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().min(0).max(360),
                        )
                        .default(0)
                        .exactOptional(),
                      points: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            ),
                          ),
                        )
                        .exactOptional(),
                      attributes: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.object({
                              spec_id: z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              ),
                              value: z.string().max(4096),
                            }),
                          ),
                        )
                        .default([])
                        .exactOptional(),
                      id: z
                        .preprocess(
                          (val) => (val === 'null' ? null : val),
                          z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            )
                            .nullable(),
                        )
                        .exactOptional(),
                      frame: z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      ),
                    }),
                  ),
                ),
                elements: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        id: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .nullable(),
                          )
                          .exactOptional(),
                        label_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0),
                        ),
                        group: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int().min(0),
                              )
                              .nullable()
                              .default(0),
                          )
                          .exactOptional(),
                        source: z.string().min(1).default('manual').exactOptional(),
                        frame: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0),
                        ),
                        attributes: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.object({
                                spec_id: z.preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().int(),
                                ),
                                value: z.string().max(4096),
                              }),
                            ),
                          )
                          .default([])
                          .exactOptional(),
                        shapes: z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.object({
                              type: ShapeTypeSchema,
                              occluded: z.stringbool().default(false).exactOptional(),
                              outside: z.stringbool().default(false).exactOptional(),
                              z_order: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().int(),
                                )
                                .default(0)
                                .exactOptional(),
                              rotation: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().min(0).max(360),
                                )
                                .default(0)
                                .exactOptional(),
                              points: z
                                .preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(
                                    z.preprocess(
                                      (val) =>
                                        typeof val === 'string' &&
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                          ? Number(val)
                                          : val,
                                      z.number(),
                                    ),
                                  ),
                                )
                                .exactOptional(),
                              attributes: z
                                .preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(
                                    z.object({
                                      spec_id: z.preprocess(
                                        (val) =>
                                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                            ? Number(val)
                                            : val,
                                        z.number().int(),
                                      ),
                                      value: z.string().max(4096),
                                    }),
                                  ),
                                )
                                .default([])
                                .exactOptional(),
                              id: z
                                .preprocess(
                                  (val) => (val === 'null' ? null : val),
                                  z
                                    .preprocess(
                                      (val) =>
                                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                          ? Number(val)
                                          : val,
                                      z.number().int(),
                                    )
                                    .nullable(),
                                )
                                .exactOptional(),
                              frame: z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int().min(0),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                  )
                  .exactOptional(),
              }),
            ),
          )
          .default([])
          .exactOptional(),
        intervals: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                label_id: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                group: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      )
                      .nullable()
                      .default(0),
                  )
                  .exactOptional(),
                source: z.string().min(1).default('manual').exactOptional(),
                attributes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        spec_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        value: z.string().max(4096),
                      }),
                    ),
                  )
                  .default([])
                  .exactOptional(),
                score: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number().min(0).max(1),
                  )
                  .default(1)
                  .exactOptional(),
                start: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0),
                  )
                  .meta({ description: 'Must be within the task frame bounds.' }),
                stop: z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(0),
                    )
                    .nullable()
                    .meta({
                      description:
                        'Exclusive interval end. May be one greater than the task stop frame.',
                    }),
                ),
              }),
            ),
          )
          .default([])
          .exactOptional(),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(z.file()) } },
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
          content: { 'application/vnd.cvat+json': { schema: resolver(z.file()) } },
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        quality: z.enum(['compressed', 'original']).exactOptional(),
        type: z.enum(['chunk', 'context_image', 'frame']),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        cloud_storage_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filename: z.string().exactOptional(),
        format: z.string(),
        location: z.enum(['cloud_storage', 'local']).exactOptional(),
        save_images: z.stringbool().default(false).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('header', z.object({ prefer: z.string().exactOptional() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        color: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        job_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        parent: z.string().exactOptional(),
        parent_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        project_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        task_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        type: z
          .enum([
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
          ])
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-organization': z.string().exactOptional() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(z.object({})) } },
          description: 'Information about the function',
        },
      },
    }),
    validator('param', z.object({ func_id: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/) })),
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
    validator('param', z.object({ func_id: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/) })),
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
            'application/vnd.cvat+json': { schema: resolver(z.array(FunctionCallSchema)) },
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
      z.object({
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-organization': z.string().exactOptional() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
      z.object({
        filter: z.string().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        role: z.enum(['worker', 'supervisor', 'maintainer', 'owner']).exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        user: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-organization': z.string().exactOptional() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        filter: z.string().exactOptional(),
        name: z.string().exactOptional(),
        owner: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        sort: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        assignee: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        name: z.string().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        owner: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        status: z.enum(['annotation', 'validation', 'completed']).exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-organization': z.string().exactOptional() })),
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
      z.object({
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-organization': z.string().exactOptional() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        cloud_storage_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filename: z.string().exactOptional(),
        lightweight: z.stringbool().default(true).exactOptional(),
        location: z.enum(['cloud_storage', 'local']).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        cloud_storage_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filename: z.string().exactOptional(),
        format: z.string().exactOptional(),
        location: z.enum(['cloud_storage', 'local']).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        cloud_storage_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filename: z.string().exactOptional(),
        format: z.string(),
        location: z.enum(['cloud_storage', 'local']).exactOptional(),
        save_images: z.stringbool().default(false).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('header', z.object({ prefer: z.string().exactOptional() })),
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
      z.object({
        cloud_storage_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filename: z.string().exactOptional(),
        location: z.enum(['cloud_storage', 'local']).default('local').exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-organization': z.string().exactOptional() })),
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
      z.object({
        filter: z.string().exactOptional(),
        frame: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        job_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        project_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        report_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        severity: z.literal('error').exactOptional(),
        sort: z.string().exactOptional(),
        task_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        type: z
          .enum([
            'missing_annotation',
            'extra_annotation',
            'mismatching_label',
            'mismatching_direction',
            'mismatching_attributes',
            'mismatching_groups',
            'covered_annotation',
          ])
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-organization': z.string().exactOptional() })),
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
      z.object({
        filter: z.string().exactOptional(),
        include_legacy: z.stringbool().default(false).exactOptional(),
        job_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        parent_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        project_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        target: z.enum(['job', 'project', 'task']).exactOptional(),
        task_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-organization': z.string().exactOptional() })),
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
    validator('query', z.object({ rq_id: z.string().exactOptional() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(z.file()) } },
          description: 'ZIP archive with per-requirement confusion matrices',
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
            'text/csv': { schema: resolver(z.file()) },
          },
          description: 'JSON confusion matrix for the requested quality requirement',
        },
        '404': { description: 'Requirement confusion matrix was not found' },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        format: z.enum(['csv', 'json']).default('json').exactOptional(),
        requirement: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(z.file()) } },
          description: '',
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ format: z.literal('json').default('json').exactOptional() })),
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
      z.object({
        filter: z.string().exactOptional(),
        inherit: z.stringbool().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        parent_type: z.enum(['project', 'task']).exactOptional(),
        project_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        task_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-organization': z.string().exactOptional() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        annotation_type: z
          .enum([
            'tag',
            'rectangle',
            'skeleton',
            'skeleton_keypoint',
            'points',
            'polyline',
            'mask',
            'polygon',
            'ellipse',
          ])
          .exactOptional(),
        enabled: z.stringbool().exactOptional(),
        filter: z.string().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        project_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        settings_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        task_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-organization': z.string().exactOptional() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
            'application/vnd.cvat+json': { schema: resolver(z.array(QualityRequirementSchema)) },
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
      z.object({
        action: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        format: z.string().exactOptional(),
        job_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        project_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        status: z.enum(['queued', 'started', 'failed', 'finished']).exactOptional(),
        subresource: z.string().exactOptional(),
        target: z.string().exactOptional(),
        task_id: z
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
            'application/vnd.oai.openapi': { schema: resolver(z.object({})) },
            'application/yaml': { schema: resolver(z.object({})) },
            'application/vnd.oai.openapi+json': { schema: resolver(z.object({})) },
            'application/json': { schema: resolver(z.object({})) },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      z.object({
        lang: z
          .enum([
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
          ])
          .exactOptional(),
        scheme: z.enum(['json', 'yaml']).exactOptional(),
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
          content: { 'application/vnd.cvat+json': { schema: resolver(z.array(FileInfoSchema)) } },
          description: '',
        },
      },
    }),
    validator(
      'query',
      z.object({ directory: z.string().exactOptional(), search: z.string().exactOptional() }),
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
            'application/vnd.cvat+json': { schema: resolver(PaginatedTaskReadListSchema) },
          },
          description: '',
        },
      },
    }),
    validator(
      'query',
      z.object({
        assignee: z.string().exactOptional(),
        dimension: z.enum(['1d', '2d', '3d']).exactOptional(),
        filter: z.string().exactOptional(),
        media_type: z.enum(['image', 'point_cloud', 'audio']).exactOptional(),
        mode: z.enum(['annotation', 'interpolation']).exactOptional(),
        name: z.string().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        owner: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        project_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        project_name: z.string().exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        status: z.enum(['annotation', 'validation', 'completed']).exactOptional(),
        subset: z.string().exactOptional(),
        tracker_link: z.string().exactOptional(),
        validation_mode: z.enum(['gt', 'gt_pool']).exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-organization': z.string().exactOptional() })),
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
      z.object({
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-organization': z.string().exactOptional() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('json', LabeledDataRequestSchema),
    validator(
      'form',
      z.object({
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                label_id: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                group: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      )
                      .nullable()
                      .default(0),
                  )
                  .exactOptional(),
                source: z.string().min(1).default('manual').exactOptional(),
                frame: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                attributes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        spec_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        value: z.string().max(4096),
                      }),
                    ),
                  )
                  .default([])
                  .exactOptional(),
              }),
            ),
          )
          .default([])
          .exactOptional(),
        shapes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                type: ShapeTypeSchema,
                occluded: z.stringbool().default(false).exactOptional(),
                outside: z.stringbool().default(false).exactOptional(),
                z_order: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .default(0)
                  .exactOptional(),
                rotation: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number().min(0).max(360),
                  )
                  .default(0)
                  .exactOptional(),
                points: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      ),
                    ),
                  )
                  .exactOptional(),
                id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                label_id: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                group: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      )
                      .nullable()
                      .default(0),
                  )
                  .exactOptional(),
                source: z.string().min(1).default('manual').exactOptional(),
                frame: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                attributes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        spec_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        value: z.string().max(4096),
                      }),
                    ),
                  )
                  .default([])
                  .exactOptional(),
                score: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number().min(0).max(1),
                  )
                  .default(1)
                  .exactOptional(),
                elements: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        type: ShapeTypeSchema,
                        occluded: z.stringbool().default(false).exactOptional(),
                        outside: z.stringbool().default(false).exactOptional(),
                        z_order: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .default(0)
                          .exactOptional(),
                        rotation: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().min(0).max(360),
                          )
                          .default(0)
                          .exactOptional(),
                        points: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              ),
                            ),
                          )
                          .exactOptional(),
                        id: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .nullable(),
                          )
                          .exactOptional(),
                        label_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0),
                        ),
                        group: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int().min(0),
                              )
                              .nullable()
                              .default(0),
                          )
                          .exactOptional(),
                        source: z.string().min(1).default('manual').exactOptional(),
                        frame: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0),
                        ),
                        attributes: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.object({
                                spec_id: z.preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().int(),
                                ),
                                value: z.string().max(4096),
                              }),
                            ),
                          )
                          .default([])
                          .exactOptional(),
                        score: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().min(0).max(1),
                          )
                          .default(1)
                          .exactOptional(),
                      }),
                    ),
                  )
                  .exactOptional(),
              }),
            ),
          )
          .default([])
          .exactOptional(),
        tracks: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                label_id: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                group: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      )
                      .nullable()
                      .default(0),
                  )
                  .exactOptional(),
                source: z.string().min(1).default('manual').exactOptional(),
                frame: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                attributes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        spec_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        value: z.string().max(4096),
                      }),
                    ),
                  )
                  .default([])
                  .exactOptional(),
                shapes: z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.object({
                      type: ShapeTypeSchema,
                      occluded: z.stringbool().default(false).exactOptional(),
                      outside: z.stringbool().default(false).exactOptional(),
                      z_order: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        )
                        .default(0)
                        .exactOptional(),
                      rotation: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().min(0).max(360),
                        )
                        .default(0)
                        .exactOptional(),
                      points: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            ),
                          ),
                        )
                        .exactOptional(),
                      attributes: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.object({
                              spec_id: z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              ),
                              value: z.string().max(4096),
                            }),
                          ),
                        )
                        .default([])
                        .exactOptional(),
                      id: z
                        .preprocess(
                          (val) => (val === 'null' ? null : val),
                          z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            )
                            .nullable(),
                        )
                        .exactOptional(),
                      frame: z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      ),
                    }),
                  ),
                ),
                elements: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        id: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .nullable(),
                          )
                          .exactOptional(),
                        label_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0),
                        ),
                        group: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int().min(0),
                              )
                              .nullable()
                              .default(0),
                          )
                          .exactOptional(),
                        source: z.string().min(1).default('manual').exactOptional(),
                        frame: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0),
                        ),
                        attributes: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.object({
                                spec_id: z.preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().int(),
                                ),
                                value: z.string().max(4096),
                              }),
                            ),
                          )
                          .default([])
                          .exactOptional(),
                        shapes: z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.object({
                              type: ShapeTypeSchema,
                              occluded: z.stringbool().default(false).exactOptional(),
                              outside: z.stringbool().default(false).exactOptional(),
                              z_order: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().int(),
                                )
                                .default(0)
                                .exactOptional(),
                              rotation: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().min(0).max(360),
                                )
                                .default(0)
                                .exactOptional(),
                              points: z
                                .preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(
                                    z.preprocess(
                                      (val) =>
                                        typeof val === 'string' &&
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                          ? Number(val)
                                          : val,
                                      z.number(),
                                    ),
                                  ),
                                )
                                .exactOptional(),
                              attributes: z
                                .preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(
                                    z.object({
                                      spec_id: z.preprocess(
                                        (val) =>
                                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                            ? Number(val)
                                            : val,
                                        z.number().int(),
                                      ),
                                      value: z.string().max(4096),
                                    }),
                                  ),
                                )
                                .default([])
                                .exactOptional(),
                              id: z
                                .preprocess(
                                  (val) => (val === 'null' ? null : val),
                                  z
                                    .preprocess(
                                      (val) =>
                                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                          ? Number(val)
                                          : val,
                                      z.number().int(),
                                    )
                                    .nullable(),
                                )
                                .exactOptional(),
                              frame: z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int().min(0),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                  )
                  .exactOptional(),
              }),
            ),
          )
          .default([])
          .exactOptional(),
        intervals: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                label_id: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                group: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      )
                      .nullable()
                      .default(0),
                  )
                  .exactOptional(),
                source: z.string().min(1).default('manual').exactOptional(),
                attributes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        spec_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        value: z.string().max(4096),
                      }),
                    ),
                  )
                  .default([])
                  .exactOptional(),
                score: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number().min(0).max(1),
                  )
                  .default(1)
                  .exactOptional(),
                start: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0),
                  )
                  .meta({ description: 'Must be within the task frame bounds.' }),
                stop: z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(0),
                    )
                    .nullable()
                    .meta({
                      description:
                        'Exclusive interval end. May be one greater than the task stop frame.',
                    }),
                ),
              }),
            ),
          )
          .default([])
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        cloud_storage_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filename: z.string().exactOptional(),
        format: z.string().exactOptional(),
        import_mode: z.enum(['append', 'replace']).default('replace').exactOptional(),
        location: z.enum(['cloud_storage', 'local']).exactOptional(),
        use_default_location: z.stringbool().default(true).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ action: z.enum(['create', 'delete', 'update']) })),
    validator('json', PatchedLabeledDataRequestSchema),
    validator(
      'form',
      z.object({
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                label_id: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                group: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      )
                      .nullable()
                      .default(0),
                  )
                  .exactOptional(),
                source: z.string().min(1).default('manual').exactOptional(),
                frame: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                attributes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        spec_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        value: z.string().max(4096),
                      }),
                    ),
                  )
                  .default([])
                  .exactOptional(),
              }),
            ),
          )
          .default([])
          .exactOptional(),
        shapes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                type: ShapeTypeSchema,
                occluded: z.stringbool().default(false).exactOptional(),
                outside: z.stringbool().default(false).exactOptional(),
                z_order: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .default(0)
                  .exactOptional(),
                rotation: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number().min(0).max(360),
                  )
                  .default(0)
                  .exactOptional(),
                points: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      ),
                    ),
                  )
                  .exactOptional(),
                id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                label_id: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                group: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      )
                      .nullable()
                      .default(0),
                  )
                  .exactOptional(),
                source: z.string().min(1).default('manual').exactOptional(),
                frame: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                attributes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        spec_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        value: z.string().max(4096),
                      }),
                    ),
                  )
                  .default([])
                  .exactOptional(),
                score: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number().min(0).max(1),
                  )
                  .default(1)
                  .exactOptional(),
                elements: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        type: ShapeTypeSchema,
                        occluded: z.stringbool().default(false).exactOptional(),
                        outside: z.stringbool().default(false).exactOptional(),
                        z_order: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().int(),
                          )
                          .default(0)
                          .exactOptional(),
                        rotation: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().min(0).max(360),
                          )
                          .default(0)
                          .exactOptional(),
                        points: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.preprocess(
                                (val) =>
                                  typeof val === 'string' &&
                                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number(),
                              ),
                            ),
                          )
                          .exactOptional(),
                        id: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .nullable(),
                          )
                          .exactOptional(),
                        label_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0),
                        ),
                        group: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int().min(0),
                              )
                              .nullable()
                              .default(0),
                          )
                          .exactOptional(),
                        source: z.string().min(1).default('manual').exactOptional(),
                        frame: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0),
                        ),
                        attributes: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.object({
                                spec_id: z.preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().int(),
                                ),
                                value: z.string().max(4096),
                              }),
                            ),
                          )
                          .default([])
                          .exactOptional(),
                        score: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' &&
                              /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                ? Number(val)
                                : val,
                            z.number().min(0).max(1),
                          )
                          .default(1)
                          .exactOptional(),
                      }),
                    ),
                  )
                  .exactOptional(),
              }),
            ),
          )
          .default([])
          .exactOptional(),
        tracks: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                label_id: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                group: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      )
                      .nullable()
                      .default(0),
                  )
                  .exactOptional(),
                source: z.string().min(1).default('manual').exactOptional(),
                frame: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                attributes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        spec_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        value: z.string().max(4096),
                      }),
                    ),
                  )
                  .default([])
                  .exactOptional(),
                shapes: z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.object({
                      type: ShapeTypeSchema,
                      occluded: z.stringbool().default(false).exactOptional(),
                      outside: z.stringbool().default(false).exactOptional(),
                      z_order: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        )
                        .default(0)
                        .exactOptional(),
                      rotation: z
                        .preprocess(
                          (val) =>
                            typeof val === 'string' &&
                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().min(0).max(360),
                        )
                        .default(0)
                        .exactOptional(),
                      points: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.preprocess(
                              (val) =>
                                typeof val === 'string' &&
                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number(),
                            ),
                          ),
                        )
                        .exactOptional(),
                      attributes: z
                        .preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.object({
                              spec_id: z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              ),
                              value: z.string().max(4096),
                            }),
                          ),
                        )
                        .default([])
                        .exactOptional(),
                      id: z
                        .preprocess(
                          (val) => (val === 'null' ? null : val),
                          z
                            .preprocess(
                              (val) =>
                                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                  ? Number(val)
                                  : val,
                              z.number().int(),
                            )
                            .nullable(),
                        )
                        .exactOptional(),
                      frame: z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      ),
                    }),
                  ),
                ),
                elements: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        id: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int(),
                              )
                              .nullable(),
                          )
                          .exactOptional(),
                        label_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0),
                        ),
                        group: z
                          .preprocess(
                            (val) => (val === 'null' ? null : val),
                            z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int().min(0),
                              )
                              .nullable()
                              .default(0),
                          )
                          .exactOptional(),
                        source: z.string().min(1).default('manual').exactOptional(),
                        frame: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(0),
                        ),
                        attributes: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z.object({
                                spec_id: z.preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().int(),
                                ),
                                value: z.string().max(4096),
                              }),
                            ),
                          )
                          .default([])
                          .exactOptional(),
                        shapes: z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(
                            z.object({
                              type: ShapeTypeSchema,
                              occluded: z.stringbool().default(false).exactOptional(),
                              outside: z.stringbool().default(false).exactOptional(),
                              z_order: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().int(),
                                )
                                .default(0)
                                .exactOptional(),
                              rotation: z
                                .preprocess(
                                  (val) =>
                                    typeof val === 'string' &&
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                      ? Number(val)
                                      : val,
                                  z.number().min(0).max(360),
                                )
                                .default(0)
                                .exactOptional(),
                              points: z
                                .preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(
                                    z.preprocess(
                                      (val) =>
                                        typeof val === 'string' &&
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                                          ? Number(val)
                                          : val,
                                      z.number(),
                                    ),
                                  ),
                                )
                                .exactOptional(),
                              attributes: z
                                .preprocess(
                                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                  z.array(
                                    z.object({
                                      spec_id: z.preprocess(
                                        (val) =>
                                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                            ? Number(val)
                                            : val,
                                        z.number().int(),
                                      ),
                                      value: z.string().max(4096),
                                    }),
                                  ),
                                )
                                .default([])
                                .exactOptional(),
                              id: z
                                .preprocess(
                                  (val) => (val === 'null' ? null : val),
                                  z
                                    .preprocess(
                                      (val) =>
                                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                          ? Number(val)
                                          : val,
                                      z.number().int(),
                                    )
                                    .nullable(),
                                )
                                .exactOptional(),
                              frame: z.preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.number().int().min(0),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                  )
                  .exactOptional(),
              }),
            ),
          )
          .default([])
          .exactOptional(),
        intervals: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                id: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable(),
                  )
                  .exactOptional(),
                label_id: z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0),
                ),
                group: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      )
                      .nullable()
                      .default(0),
                  )
                  .exactOptional(),
                source: z.string().min(1).default('manual').exactOptional(),
                attributes: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.object({
                        spec_id: z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                        value: z.string().max(4096),
                      }),
                    ),
                  )
                  .default([])
                  .exactOptional(),
                score: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number().min(0).max(1),
                  )
                  .default(1)
                  .exactOptional(),
                start: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(0),
                  )
                  .meta({ description: 'Must be within the task frame bounds.' }),
                stop: z.preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(0),
                    )
                    .nullable()
                    .meta({
                      description:
                        'Exclusive interval end. May be one greater than the task stop frame.',
                    }),
                ),
              }),
            ),
          )
          .default([])
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        cloud_storage_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filename: z.string().exactOptional(),
        lightweight: z.stringbool().default(true).exactOptional(),
        location: z.enum(['cloud_storage', 'local']).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        quality: z.enum(['compressed', 'original']).exactOptional(),
        type: z.enum(['chunk', 'context_image', 'frame']),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'header',
      z.object({
        'upload-finish': z.stringbool().exactOptional(),
        'upload-multiple': z.stringbool().exactOptional(),
        'upload-start': z.stringbool().exactOptional(),
      }),
    ),
    validator('json', DataRequestSchema),
    validator(
      'form',
      z
        .object({
          chunk_size: z
            .preprocess(
              (val) => (val === 'null' ? null : val),
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(0).max(2147483647),
                )
                .nullable()
                .meta({ description: 'Maximum number of frames per chunk' }),
            )
            .exactOptional(),
          image_quality: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1).max(100),
            )
            .meta({
              description:
                'Image quality to use during annotation, required for image and video-based tasks',
            })
            .exactOptional(),
          start_frame: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0).max(2147483647),
            )
            .meta({ description: 'First frame index' })
            .exactOptional(),
          stop_frame: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(0).max(2147483647),
            )
            .meta({ description: 'Last frame index' })
            .exactOptional(),
          frame_filter: z
            .string()
            .max(256)
            .meta({ description: "Frame filter. The only supported syntax is: 'step=N'" })
            .exactOptional(),
          client_files: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.file()),
            )
            .default([])
            .meta({
              description:
                '\nUploaded files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
            })
            .exactOptional(),
          server_files: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().min(1).max(1024)),
            )
            .default([])
            .meta({
              description:
                '\nPaths to files from a file share mounted on the server, or from a cloud storage.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
            })
            .exactOptional(),
          remote_files: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().min(1).max(1024)),
            )
            .default([])
            .meta({
              description:
                '\nDirect download URLs for files.\nMust contain all files from job_file_mapping if job_file_mapping is not empty.\n',
            })
            .exactOptional(),
          use_zip_chunks: z
            .stringbool()
            .default(false)
            .meta({
              description:
                'When true, video chunks will be represented as zip archives with decoded video frames.\nWhen false, video chunks are represented as video segments\n',
            })
            .exactOptional(),
          server_files_exclude: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().min(1).max(1024)),
            )
            .default([])
            .meta({
              description:
                "Paths to files and directories from a file share mounted on the server, or from a cloud storage\nthat should be excluded from the directories specified in server_files.\nThis option cannot be used together with filename_pattern.\nThe server_files_exclude parameter cannot be used to exclude a part of dataset from an archive.\n\nExamples:\n\nExclude all files from subfolder 'sub/sub_1/sub_2'and single file 'sub/image.jpg' from specified folder:\nserver_files = ['sub/'], server_files_exclude = ['sub/sub_1/sub_2/', 'sub/image.jpg']\n\nExclude all cloud storage files with prefix 'sub' from the content of manifest file:\nserver_files = ['manifest.jsonl'], server_files_exclude = ['sub/']\n",
            })
            .exactOptional(),
          cloud_storage_id: z
            .preprocess(
              (val) => (val === 'null' ? null : val),
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .nullable()
                .meta({
                  description:
                    'If not null, the files referenced by server_files will be retrieved\nfrom the cloud storage with the specified ID.\nThe cloud storages applicable depend on the context.\nIn the user sandbox, only the user sandbox cloud storages can be used.\nIn an organization, only the organization cloud storages can be used.\n',
                  writeOnly: true,
                }),
            )
            .exactOptional(),
          use_cache: z
            .stringbool()
            .default(false)
            .meta({
              description:
                'Enable or disable task data chunk caching for the task.\nRead more: https://docs.cvat.ai/docs/manual/advanced/data_on_fly/\n',
            })
            .exactOptional(),
          copy_data: z
            .stringbool()
            .default(false)
            .meta({
              description:
                'Copy data from the server file share to CVAT during the task creation.\nThis will create a copy of the data, making the server independent from\nthe file share availability\n',
            })
            .exactOptional(),
          storage_method: StorageMethodSchema.exactOptional(),
          sorting_method: SortingMethodSchema.exactOptional(),
          filename_pattern: z
            .string()
            .min(1)
            .nullable()
            .meta({
              description:
                'A filename filter for cloud storage files\nlisted in the manifest. Supports fnmatch wildcards.\nRead more: https://docs.python.org/3/library/fnmatch.html\n',
            })
            .exactOptional(),
          job_file_mapping: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().min(1).max(1024)),
                ),
              ),
            )
            .meta({
              description:
                '\nRepresents a file-to-job mapping.\nUseful to specify a custom job configuration during task creation.\nThis option is not compatible with most other job split-related options.\nFiles in the jobs must not overlap or repeat.\nJob file mapping files must be a subset of the input files.\nIf directories are specified in server_files, all files obtained by recursive search\nin the specified directories will be used as input files.\nIn case of missing items in the input files, an error will be raised.\n\nExample:\n[\n\n    ["file1.jpg", "file2.jpg"], # job #1 files\n    ["file3.png"], # job #2 files\n    ["file4.jpg", "file5.png", "file6.bmp"], # job #3 files\n]\n',
              writeOnly: true,
            })
            .exactOptional(),
          upload_file_order: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().min(1).max(1024)),
            )
            .meta({
              description:
                'Allows to specify file order for client_file uploads.\nOnly valid with the "predefined" sorting method selected.\n\nTo state that the input files are sent in the correct order,\npass an empty list.\n\nIf you want to send files in an arbitrary order\nand reorder them afterwards on the server,\npass the list of file names in the required order.\n',
              writeOnly: true,
            })
            .exactOptional(),
          validation_params: z
            .preprocess(
              (val) => (val === 'null' ? null : val),
              z
                .object({
                  mode: ValidationModeSchema,
                  frame_selection_method: FrameSelectionMethodSchema.exactOptional(),
                  random_seed: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(0),
                    )
                    .meta({
                      description:
                        'The seed value for the random number generator.\nThe same value will produce the same frame sets.\nApplicable only to random frame selection methods.\nBy default, a random value is used.\n',
                    })
                    .exactOptional(),
                  frames: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(z.string().min(1).max(1024)),
                    )
                    .meta({
                      description:
                        'The list of file names to be included in the validation set.\nApplicable only to the "manual" frame selection method.\nCan only be used for images.\n',
                      writeOnly: true,
                    })
                    .exactOptional(),
                  frame_count: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(1),
                    )
                    .meta({
                      description:
                        'The number of frames to be included in the validation set.\nApplicable only to the "random_uniform" frame selection method\n',
                    })
                    .exactOptional(),
                  frame_share: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number(),
                    )
                    .meta({
                      description:
                        'The share of frames to be included in the validation set.\nApplicable only to the "random_uniform" frame selection method\n',
                    })
                    .exactOptional(),
                  frames_per_job_count: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(1),
                    )
                    .meta({
                      description:
                        'The number of frames to be included in the validation set from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
                    })
                    .exactOptional(),
                  frames_per_job_share: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' &&
                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                          ? Number(val)
                          : val,
                      z.number(),
                    )
                    .meta({
                      description:
                        'The share of frames to be included in the validation set from each annotation job.\nApplicable only to the "random_per_job" frame selection method\n',
                    })
                    .exactOptional(),
                })
                .nullable(),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Read more about parameters here:\nhttps://docs.cvat.ai/docs/manual/basics/create-annotation-task/#advanced-configuration',
        }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        cloud_storage_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filename: z.string().exactOptional(),
        format: z.string(),
        location: z.enum(['cloud_storage', 'local']).exactOptional(),
        save_images: z.stringbool().default(false).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('header', z.object({ prefer: z.string().exactOptional() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        cloud_storage_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filename: z.string().exactOptional(),
        location: z.enum(['cloud_storage', 'local']).default('local').exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-organization': z.string().exactOptional() })),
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
      z.object({
        filter: z.string().exactOptional(),
        first_name: z.string().exactOptional(),
        is_active: z.stringbool().exactOptional(),
        last_name: z.string().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        username: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-organization': z.string().exactOptional() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-organization': z.string().exactOptional() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        filter: z.string().exactOptional(),
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        owner: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        project_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        target_url: z.string().exactOptional(),
        type: z.enum(['organization', 'project', 'server']).exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-organization': z.string().exactOptional() })),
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
      z.object({
        org: z.string().exactOptional(),
        org_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-organization': z.string().exactOptional() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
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
        page_size: z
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
      z.object({
        delivery_id: z.string().regex(/^\d+$/),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        delivery_id: z.string().regex(/^\d+$/),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        type: z.enum(['all', 'organization', 'project', 'server']).default('all').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
