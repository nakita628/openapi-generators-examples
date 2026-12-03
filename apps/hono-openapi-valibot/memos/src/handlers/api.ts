import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AcceptSpaceInvitationRequestSchema,
  AttachmentSchema,
  BatchDeleteAttachmentsRequestSchema,
  BatchGetInstanceSettingsRequestSchema,
  BatchGetInstanceSettingsResponseSchema,
  BatchGetLinkMetadataRequestSchema,
  BatchGetLinkMetadataResponseSchema,
  BatchGetUsersRequestSchema,
  BatchGetUsersResponseSchema,
  ConfigurationStatusSchema,
  CreateLinkedIdentityRequestSchema,
  CreatePersonalAccessTokenRequestSchema,
  CreatePersonalAccessTokenResponseSchema,
  DeclineSpaceInvitationRequestSchema,
  EmbeddingIndexStatusSchema,
  GetCurrentUserResponseSchema,
  GetUserWebhookSigningSecretResponseSchema,
  IdentityProviderSchema,
  ImportMemosRequestSchema,
  ImportMemosResponseSchema,
  InstanceProfileSchema,
  InstanceSettingSchema,
  InstanceStatsSchema,
  LinkMetadataSchema,
  LinkedIdentitySchema,
  ListAIProviderModelsResponseSchema,
  ListAIProviderTypesResponseSchema,
  ListAttachmentsResponseSchema,
  ListIdentityProvidersResponseSchema,
  ListLinkedIdentitiesResponseSchema,
  ListMemoAttachmentsResponseSchema,
  ListMemoReactionsResponseSchema,
  ListMemoRelationsResponseSchema,
  ListMemoSharesResponseSchema,
  ListMemoViewsResponseSchema,
  ListMemosResponseSchema,
  ListPersonalAccessTokensResponseSchema,
  ListSpaceInvitationsResponseSchema,
  ListSpaceMembersResponseSchema,
  ListSpacesResponseSchema,
  ListUserNotificationsResponseSchema,
  ListUserSettingsResponseSchema,
  ListUserSpaceInvitationsResponseSchema,
  ListUserStatsResponseSchema,
  ListUserWebhooksResponseSchema,
  ListUsersResponseSchema,
  MemoSchema,
  MemoShareSchema,
  MemoViewSchema,
  ReactionSchema,
  RefreshTokenRequestSchema,
  RefreshTokenResponseSchema,
  ReorderMemoViewsRequestSchema,
  ReorderMemoViewsResponseSchema,
  SemanticSearchMemosResponseSchema,
  SetMemoAttachmentsRequestSchema,
  SetMemoRelationsRequestSchema,
  SignInRequestSchema,
  SignInResponseSchema,
  SpaceSchema,
  SpaceInvitationSchema,
  SpaceMemberSchema,
  StatusSchema,
  SuggestTagsRequestSchema,
  SuggestTagsResponseSchema,
  TestInstanceEmailSettingRequestSchema,
  TranscribeRequestSchema,
  TranscribeResponseSchema,
  UploadAttachmentRequestSchema,
  UploadAttachmentResponseSchema,
  UpsertMemoReactionRequestSchema,
  UserSchema,
  UserNotificationSchema,
  UserSettingSchema,
  UserStatsSchema,
  UserUsageSchema,
  UserWebhookSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/ai/embeddingIndexStatus',
    describeRoute({
      tags: ['AIService'],
      description:
        'GetEmbeddingIndexStatus reports how far the instance has indexed its memos for\n MemoService.SemanticSearchMemos. The caller must be an administrator.',
      operationId: 'AIService_GetEmbeddingIndexStatus',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(EmbeddingIndexStatusSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ai/providerTypes',
    describeRoute({
      tags: ['AIService'],
      description:
        "ListAIProviderTypes describes the AI provider types this server supports: each type's default endpoint,\n key rules and capabilities. The caller must be an administrator.",
      operationId: 'AIService_ListAIProviderTypes',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListAIProviderTypesResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ai/providers/:providerId/models',
    describeRoute({
      tags: ['AIService'],
      description:
        'ListAIProviderModels lists the models a configured provider reports. Errors carry the AI failure reasons of\n InstanceService.UpdateInstanceSetting. The caller must be an administrator.',
      operationId: 'AIService_ListAIProviderModels',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListAIProviderModelsResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ providerId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ai:suggestTags',
    describeRoute({
      tags: ['AIService'],
      description:
        "SuggestTags recommends tags for a Markdown draft, preferring the caller's existing vocabulary.",
      operationId: 'AIService_SuggestTags',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SuggestTagsResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('json', SuggestTagsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ai:transcribe',
    describeRoute({
      tags: ['AIService'],
      description:
        "Transcribe transcribes an audio file with the instance's configured\n transcription provider. The caller must be signed in, and requests are rate limited per user.",
      operationId: 'AIService_Transcribe',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(TranscribeResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('json', TranscribeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/attachments',
    describeRoute({
      tags: ['AttachmentService'],
      description:
        "ListAttachments lists attachments linked to memos the caller can read, plus the caller's unlinked uploads.",
      operationId: 'AttachmentService_ListAttachments',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListAttachmentsResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
          filter: v.string(),
          orderBy: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/attachments',
    describeRoute({
      tags: ['AttachmentService'],
      description: 'CreateAttachment creates an attachment from inline content.',
      operationId: 'AttachmentService_CreateAttachment',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(AttachmentSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('query', v.partial(v.object({ attachmentId: v.string() }))),
    validator('json', AttachmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/attachments/:attachment',
    describeRoute({
      tags: ['AttachmentService'],
      description:
        'GetAttachment gets an attachment by name. An unlinked attachment is visible only to its uploader and admins;\n a linked attachment follows the read access of its memo.',
      operationId: 'AttachmentService_GetAttachment',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(AttachmentSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ attachment: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/attachments/:attachment',
    describeRoute({
      tags: ['AttachmentService'],
      description: 'DeleteAttachment deletes an attachment uploaded by the caller.',
      operationId: 'AttachmentService_DeleteAttachment',
      responses: {
        '200': { description: 'OK', content: {} },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ attachment: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/attachments/:attachment',
    describeRoute({
      tags: ['AttachmentService'],
      description:
        'UpdateAttachment updates an attachment. Only `filename` can be updated. The caller must be the uploader or an\n admin.',
      operationId: 'AttachmentService_UpdateAttachment',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(AttachmentSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ attachment: v.string() })),
    validator('query', v.partial(v.object({ updateMask: v.string() }))),
    validator('json', AttachmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/attachments:batchDelete',
    describeRoute({
      tags: ['AttachmentService'],
      description:
        'BatchDeleteAttachments deletes up to 100 attachments in one atomic request. The caller must be the uploader of\n each attachment or an admin.',
      operationId: 'AttachmentService_BatchDeleteAttachments',
      responses: {
        '200': { description: 'OK', content: {} },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('json', BatchDeleteAttachmentsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/attachments:upload',
    describeRoute({
      tags: ['AttachmentService'],
      description:
        'UploadAttachment uploads a file in bounded chunks. The first call carries the spec and returns an upload_id;\n later calls carry that upload_id. Uploads are bound to the authenticated user, expire after 30 minutes of\n inactivity, and do not survive a server restart.',
      operationId: 'AttachmentService_UploadAttachment',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(UploadAttachmentResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('json', UploadAttachmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/auth/me',
    describeRoute({
      tags: ['AuthService'],
      description:
        "GetCurrentUser returns the authenticated user, similar to OIDC's /userinfo endpoint.\n When the caller is not signed in or the account is no longer active, clears the refresh token cookie and returns\n UNAUTHENTICATED.",
      operationId: 'AuthService_GetCurrentUser',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(GetCurrentUserResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/auth/refresh',
    describeRoute({
      tags: ['AuthService'],
      description:
        'RefreshToken exchanges the refresh token for a new access token.\n The refresh token is read from the HttpOnly cookie and rotated: the old token is revoked and a new one with a\n fresh 30-day expiry is set in the cookie.\n Public, so it can be called after the access token has expired.',
      operationId: 'AuthService_RefreshToken',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(RefreshTokenResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('json', RefreshTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/auth/signin',
    describeRoute({
      tags: ['AuthService'],
      description:
        'SignIn authenticates a user with password or SSO credentials.\n On success, returns a short-lived access token and sets a refresh token in an HttpOnly cookie.\n Public. Attempts are rate limited. Archived users cannot sign in.',
      operationId: 'AuthService_SignIn',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SignInResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('json', SignInRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/auth/signout',
    describeRoute({
      tags: ['AuthService'],
      description:
        'SignOut ends the current session.\n Revokes the refresh token from the cookie and clears the cookie.',
      operationId: 'AuthService_SignOut',
      responses: {
        '200': { description: 'OK', content: {} },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identity-providers',
    describeRoute({
      tags: ['IdentityProviderService'],
      description:
        'ListIdentityProviders lists identity providers.\n Public, so the sign-in page can show SSO options. Client secrets are never returned.',
      operationId: 'IdentityProviderService_ListIdentityProviders',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(ListIdentityProvidersResponseSchema) },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/identity-providers',
    describeRoute({
      tags: ['IdentityProviderService'],
      description:
        'CreateIdentityProvider creates an identity provider.\n Requires the admin role. Fails with FAILED_PRECONDITION when the ID belongs to a provider configured by the\n deployment.',
      operationId: 'IdentityProviderService_CreateIdentityProvider',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(IdentityProviderSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('query', v.partial(v.object({ identityProviderId: v.string() }))),
    validator('json', IdentityProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/identity-providers/:identity-provider',
    describeRoute({
      tags: ['IdentityProviderService'],
      description:
        'GetIdentityProvider gets an identity provider.\n The client secret is never returned.',
      operationId: 'IdentityProviderService_GetIdentityProvider',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(IdentityProviderSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ 'identity-provider': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/identity-providers/:identity-provider',
    describeRoute({
      tags: ['IdentityProviderService'],
      description:
        'DeleteIdentityProvider deletes an identity provider.\n Requires the admin role. Providers configured by the deployment cannot be deleted. Fails with\n FAILED_PRECONDITION when password sign-in is disabled for regular users and no other effective provider remains.',
      operationId: 'IdentityProviderService_DeleteIdentityProvider',
      responses: {
        '200': { description: 'OK', content: {} },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ 'identity-provider': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/identity-providers/:identity-provider',
    describeRoute({
      tags: ['IdentityProviderService'],
      description:
        'UpdateIdentityProvider updates an identity provider.\n Requires the admin role. Providers configured by the deployment cannot be updated.',
      operationId: 'IdentityProviderService_UpdateIdentityProvider',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(IdentityProviderSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ 'identity-provider': v.string() })),
    validator('query', v.partial(v.object({ updateMask: v.string() }))),
    validator('json', IdentityProviderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/instance/configuration',
    describeRoute({
      tags: ['InstanceService'],
      description:
        'GetConfigurationStatus gets what declarative configuration manages: the managed resources and the last apply.\n Admin only. It carries resource names and field paths, never a configured value.',
      operationId: 'InstanceService_GetConfigurationStatus',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ConfigurationStatusSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/instance/profile',
    describeRoute({
      tags: ['InstanceService'],
      description:
        'GetInstanceProfile gets the instance profile. Available without authentication, including on a private instance.',
      operationId: 'InstanceService_GetInstanceProfile',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(InstanceProfileSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/instance/settings/notification:testEmail',
    describeRoute({
      tags: ['InstanceService'],
      description:
        'TestInstanceEmailSetting sends a test email with the provided or stored SMTP settings. Admin only.',
      operationId: 'InstanceService_TestInstanceEmailSetting',
      responses: {
        '200': { description: 'OK', content: {} },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('json', TestInstanceEmailSettingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/instance/settings:batchGet',
    describeRoute({
      tags: ['InstanceService'],
      description:
        'BatchGetInstanceSettings gets up to 100 instance settings in request order, with the same access rules as\n GetInstanceSetting. The call fails if any setting cannot be returned.',
      operationId: 'InstanceService_BatchGetInstanceSettings',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(BatchGetInstanceSettingsResponseSchema) },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('json', BatchGetInstanceSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/instance/stats',
    describeRoute({
      tags: ['InstanceService'],
      description:
        'GetInstanceStats gets resource usage statistics for the instance. Admin only. Results are cached for 60 seconds.',
      operationId: 'InstanceService_GetInstanceStats',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(InstanceStatsSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/instance/:instance/*',
    describeRoute({
      tags: ['InstanceService'],
      description:
        'GetInstanceSetting gets an instance setting. Available without authentication, except STORAGE, NOTIFICATION,\n USAGE_LIMITS and AI, which are admin only.',
      operationId: 'InstanceService_GetInstanceSetting',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(InstanceSettingSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ instance: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/instance/:instance/*',
    describeRoute({
      tags: ['InstanceService'],
      description:
        'UpdateInstanceSetting replaces an instance setting. Admin only. Fields declarative configuration manages cannot be\n changed. Empty write-only credentials keep the stored values.\n\n Saving the AI setting lists the models of each provider that is new or whose type, endpoint or key changed. A\n rejected key, an unreachable or redirecting endpoint, or no answer in time refuses the save with a\n google.rpc.ErrorInfo in the "memos.api" domain: AI_PROVIDER_AUTH_FAILED or AI_PROVIDER_REDIRECTED with\n FAILED_PRECONDITION, AI_PROVIDER_UNREACHABLE with UNAVAILABLE, AI_PROVIDER_TIMEOUT with DEADLINE_EXCEEDED.\n Metadata "upstream_status" carries the provider\'s HTTP status when there was one. Other provider answers do not\n refuse the save.',
      operationId: 'InstanceService_UpdateInstanceSetting',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(InstanceSettingSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ instance: v.string() })),
    validator('query', v.partial(v.object({ updateMask: v.string() }))),
    validator('json', InstanceSettingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos',
    describeRoute({
      tags: ['MemoService'],
      description:
        'ListMemos lists the memos the caller can read, comments included. Narrow\n to top-level memos with the filter `parent == null`. Anonymous callers can\n list only when the instance allows public access.',
      operationId: 'MemoService_ListMemos',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListMemosResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
          filter: v.string(),
          orderBy: v.string(),
          showDeleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          state: v.picklist(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/memos',
    describeRoute({
      tags: ['MemoService'],
      description:
        'CreateMemo creates a memo owned by the authenticated user. The request body\n is a Memo; set its Markdown content and visibility (defaults to PRIVATE).\n Set memo.parent to create a comment on that memo, which must be readable by\n the caller and not archived. Requires authentication.',
      operationId: 'MemoService_CreateMemo',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(MemoSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('query', v.partial(v.object({ memoId: v.string() }))),
    validator('json', MemoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos/-/linkMetadata',
    describeRoute({
      tags: ['MemoService'],
      description: 'GetLinkMetadata fetches the title, description, and image of a link.',
      operationId: 'MemoService_GetLinkMetadata',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(LinkMetadataSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('query', v.partial(v.object({ url: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/memos/-/linkMetadata:batchGet',
    describeRoute({
      tags: ['MemoService'],
      description: 'BatchGetLinkMetadata fetches the metadata of up to 10 links.',
      operationId: 'MemoService_BatchGetLinkMetadata',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(BatchGetLinkMetadataResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('json', BatchGetLinkMetadataRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos/:memo',
    describeRoute({
      tags: ['MemoService'],
      description: 'GetMemo gets a memo. Requires read access to the memo.',
      operationId: 'MemoService_GetMemo',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(MemoSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ memo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/memos/:memo',
    describeRoute({
      tags: ['MemoService'],
      description:
        'DeleteMemo deletes the named memo and its comment subtree, including nested\n replies and their owned resources. It removes incident relations for all\n deleted memos. Requires the memo creator or an instance administrator.',
      operationId: 'MemoService_DeleteMemo',
      responses: {
        '200': { description: 'OK', content: {} },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ memo: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          force: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/memos/:memo',
    describeRoute({
      tags: ['MemoService'],
      description:
        'UpdateMemo updates the memo fields listed in update_mask. Requires the memo\n creator or an instance administrator.',
      operationId: 'MemoService_UpdateMemo',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(MemoSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ memo: v.string() })),
    validator('query', v.partial(v.object({ updateMask: v.string() }))),
    validator('json', MemoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos/:memo/attachments',
    describeRoute({
      tags: ['MemoService'],
      description:
        'ListMemoAttachments lists the attachments of a memo. Requires read access\n to the memo.',
      operationId: 'MemoService_ListMemoAttachments',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListMemoAttachmentsResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ memo: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/memos/:memo/attachments',
    describeRoute({
      tags: ['MemoService'],
      description:
        'SetMemoAttachments replaces the full set of attachments on a memo with the\n provided list (not an append). Pass the complete desired set; an empty list\n clears all attachments. Idempotent. Requires the memo creator or an\n instance administrator.',
      operationId: 'MemoService_SetMemoAttachments',
      responses: {
        '200': { description: 'OK', content: {} },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ memo: v.string() })),
    validator('json', SetMemoAttachmentsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos/:memo/reactions',
    describeRoute({
      tags: ['MemoService'],
      description:
        'ListMemoReactions lists the reactions on a memo. Requires read access to\n the memo.',
      operationId: 'MemoService_ListMemoReactions',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListMemoReactionsResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ memo: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/memos/:memo/reactions',
    describeRoute({
      tags: ['MemoService'],
      description:
        "UpsertMemoReaction adds or updates the authenticated user's reaction on a\n memo. Requires read access to the memo.",
      operationId: 'MemoService_UpsertMemoReaction',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ReactionSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ memo: v.string() })),
    validator('json', UpsertMemoReactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/memos/:memo/reactions/:reaction',
    describeRoute({
      tags: ['MemoService'],
      description:
        'DeleteMemoReaction deletes a reaction. Requires the reaction creator or an\n instance administrator.',
      operationId: 'MemoService_DeleteMemoReaction',
      responses: {
        '200': { description: 'OK', content: {} },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ memo: v.string(), reaction: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos/:memo/relations',
    describeRoute({
      tags: ['MemoService'],
      description:
        'ListMemoRelations lists the relations of a memo in both directions.\n Requires read access to the memo.',
      operationId: 'MemoService_ListMemoRelations',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListMemoRelationsResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ memo: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/memos/:memo/relations',
    describeRoute({
      tags: ['MemoService'],
      description:
        'SetMemoRelations replaces the full set of relations on a memo with the\n provided list. An empty list clears them. Requires the memo creator or an\n instance administrator.',
      operationId: 'MemoService_SetMemoRelations',
      responses: {
        '200': { description: 'OK', content: {} },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ memo: v.string() })),
    validator('json', SetMemoRelationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos/:memo/shares',
    describeRoute({
      tags: ['MemoService'],
      description:
        'ListMemoShares lists all share links for a memo. Requires the memo creator\n or an instance administrator.',
      operationId: 'MemoService_ListMemoShares',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListMemoSharesResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ memo: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/memos/:memo/shares',
    describeRoute({
      tags: ['MemoService'],
      description:
        'CreateMemoShare creates a share link for a memo. Requires the memo creator\n or an instance administrator. Only active memos without SPACE visibility\n can be shared.',
      operationId: 'MemoService_CreateMemoShare',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(MemoShareSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ memo: v.string() })),
    validator('json', MemoShareSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/memos/:memo/shares/:share',
    describeRoute({
      tags: ['MemoService'],
      description:
        'DeleteMemoShare revokes a share link. Requires the memo creator or an\n instance administrator.',
      operationId: 'MemoService_DeleteMemoShare',
      responses: {
        '200': { description: 'OK', content: {} },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ memo: v.string(), share: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/memos:semanticSearch',
    describeRoute({
      tags: ['MemoService'],
      description:
        'SemanticSearchMemos lists the memos closest in meaning to a phrase or a\n natural-language description, closest first, among the memos the caller can\n read. It does not match words; use ListMemos with a content.contains filter\n for that. Requires authentication and an embedding model on the instance.',
      operationId: 'MemoService_SemanticSearchMemos',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SemanticSearchMemosResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          query: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
          filter: v.string(),
          state: v.picklist(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/shares/:shareToken/memo',
    describeRoute({
      tags: ['MemoService'],
      description:
        'GetSharedMemo resolves a share token to its memo. No authentication is\n required. Returns NOT_FOUND if the token is invalid or expired.',
      operationId: 'MemoService_GetSharedMemo',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(MemoSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ shareToken: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces',
    describeRoute({
      tags: ['SpaceService'],
      description: 'ListSpaces lists the spaces of which the authenticated caller is a member.',
      operationId: 'SpaceService_ListSpaces',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListSpacesResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces',
    describeRoute({
      tags: ['SpaceService'],
      description:
        'CreateSpace creates a space and makes the authenticated caller its first\n administrator.',
      operationId: 'SpaceService_CreateSpace',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SpaceSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('query', v.partial(v.object({ spaceId: v.string() }))),
    validator('json', SpaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:space',
    describeRoute({
      tags: ['SpaceService'],
      description:
        'GetSpace gets a space of which the authenticated caller is a member.\n Spaces the caller is not a member of are reported as not found.',
      operationId: 'SpaceService_GetSpace',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SpaceSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ space: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:space',
    describeRoute({
      tags: ['SpaceService'],
      description:
        'DeleteSpace permanently deletes a space and every memo currently placed\n in it. It never follows memo relations to other memos. Only a space\n administrator can delete a space.',
      operationId: 'SpaceService_DeleteSpace',
      responses: {
        '200': { description: 'OK', content: {} },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ space: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/spaces/:space',
    describeRoute({
      tags: ['SpaceService'],
      description:
        'UpdateSpace updates space metadata. Only a space administrator can update\n a space.',
      operationId: 'SpaceService_UpdateSpace',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SpaceSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ space: v.string() })),
    validator('query', v.partial(v.object({ updateMask: v.string() }))),
    validator('json', SpaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:space/invitations',
    describeRoute({
      tags: ['SpaceService'],
      description:
        'ListSpaceInvitations lists the pending invitations for a space. Only a\n space administrator can list them.',
      operationId: 'SpaceService_ListSpaceInvitations',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListSpaceInvitationsResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ space: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:space/invitations',
    describeRoute({
      tags: ['SpaceService'],
      description:
        'CreateSpaceInvitation invites an existing active user to a space. Only a\n space administrator can invite. The invitee gets no space access until\n they accept.',
      operationId: 'SpaceService_CreateSpaceInvitation',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SpaceInvitationSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ space: v.string() })),
    validator('json', SpaceInvitationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:space/invitations/:invitation',
    describeRoute({
      tags: ['SpaceService'],
      description:
        'GetSpaceInvitation gets one pending invitation. Only the invitee or a\n space administrator can get it.',
      operationId: 'SpaceService_GetSpaceInvitation',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SpaceInvitationSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ space: v.string(), invitation: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:space/invitations/:invitation',
    describeRoute({
      tags: ['SpaceService'],
      description:
        'DeleteSpaceInvitation revokes a pending invitation. Only a space\n administrator can revoke it.',
      operationId: 'SpaceService_DeleteSpaceInvitation',
      responses: {
        '200': { description: 'OK', content: {} },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ space: v.string(), invitation: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:space/invitations/:invitation:accept',
    describeRoute({
      tags: ['SpaceService'],
      description:
        'AcceptSpaceInvitation accepts a pending invitation and creates a\n membership with the invited role. Only the invitee can accept it.',
      operationId: 'SpaceService_AcceptSpaceInvitation',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SpaceMemberSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ space: v.string(), invitation: v.string() })),
    validator('json', AcceptSpaceInvitationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/spaces/:space/invitations/:invitation:decline',
    describeRoute({
      tags: ['SpaceService'],
      description:
        'DeclineSpaceInvitation declines a pending invitation without creating a\n membership. Only the invitee can decline it.',
      operationId: 'SpaceService_DeclineSpaceInvitation',
      responses: {
        '200': { description: 'OK', content: {} },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ space: v.string(), invitation: v.string() })),
    validator('json', DeclineSpaceInvitationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:space/members',
    describeRoute({
      tags: ['SpaceService'],
      description:
        'ListSpaceMembers lists the members of a space. The caller must be a member\n of the space.',
      operationId: 'SpaceService_ListSpaceMembers',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListSpaceMembersResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ space: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spaces/:space/members/:member',
    describeRoute({
      tags: ['SpaceService'],
      description:
        'GetSpaceMember gets one membership in a space. The caller must be a member\n of the space.',
      operationId: 'SpaceService_GetSpaceMember',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SpaceMemberSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ space: v.string(), member: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/spaces/:space/members/:member',
    describeRoute({
      tags: ['SpaceService'],
      description:
        'DeleteSpaceMember removes a member. A space administrator can remove any\n member, and a member may delete their own membership to leave the space.\n A space must keep at least one administrator.',
      operationId: 'SpaceService_DeleteSpaceMember',
      responses: {
        '200': { description: 'OK', content: {} },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ space: v.string(), member: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/spaces/:space/members/:member',
    describeRoute({
      tags: ['SpaceService'],
      description:
        "UpdateSpaceMember changes a member's space role. Only a space administrator\n can change roles, and a space must keep at least one administrator.",
      operationId: 'SpaceService_UpdateSpaceMember',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SpaceMemberSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ space: v.string(), member: v.string() })),
    validator('query', v.partial(v.object({ updateMask: v.string() }))),
    validator('json', SpaceMemberSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users',
    describeRoute({
      tags: ['UserService'],
      description: 'ListUsers lists users in every state. Only admins may call it.',
      operationId: 'UserService_ListUsers',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListUsersResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
          filter: v.string(),
          showDeleted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users',
    describeRoute({
      tags: ['UserService'],
      description:
        'CreateUser creates a user. The first user of an instance becomes an admin.\n Otherwise, unless an admin calls it, the instance must allow user\n registration and password sign-up, and the new user gets the USER role.',
      operationId: 'UserService_CreateUser',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          userId: v.string(),
          validateOnly: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          requestId: v.string(),
        }),
      ),
    ),
    validator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user',
    describeRoute({
      tags: ['UserService'],
      description: 'GetUser gets a user by resource name.',
      operationId: 'UserService_GetUser',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ user: v.string() })),
    validator('query', v.partial(v.object({ readMask: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user',
    describeRoute({
      tags: ['UserService'],
      description:
        'DeleteUser deletes a user. Users may delete themselves; admins may delete\n anyone. A user who belongs to any space cannot be deleted.',
      operationId: 'UserService_DeleteUser',
      responses: {
        '200': { description: 'OK', content: {} },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ user: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          force: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/users/:user',
    describeRoute({
      tags: ['UserService'],
      description:
        "UpdateUser updates a user. Users may update themselves; admins may update\n anyone. Changing the password ends the user's other sessions.",
      operationId: 'UserService_UpdateUser',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ user: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          updateMask: v.string(),
          allowMissing: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/linkedIdentities',
    describeRoute({
      tags: ['UserService'],
      description:
        'ListLinkedIdentities lists the SSO identities linked to a user. The user\n and admins may call it.',
      operationId: 'UserService_ListLinkedIdentities',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListLinkedIdentitiesResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ user: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/:user/linkedIdentities',
    describeRoute({
      tags: ['UserService'],
      description:
        'CreateLinkedIdentity completes an OAuth flow and links the resulting SSO\n identity to the authenticated user, who must be the parent.',
      operationId: 'UserService_CreateLinkedIdentity',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(LinkedIdentitySchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ user: v.string() })),
    validator('json', CreateLinkedIdentityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/linkedIdentities/:linkedIdentity',
    describeRoute({
      tags: ['UserService'],
      description:
        'GetLinkedIdentity gets an SSO identity linked to a user. The user and\n admins may call it.',
      operationId: 'UserService_GetLinkedIdentity',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(LinkedIdentitySchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ user: v.string(), linkedIdentity: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user/linkedIdentities/:linkedIdentity',
    describeRoute({
      tags: ['UserService'],
      description:
        'DeleteLinkedIdentity unlinks an SSO identity from a user. The user and\n admins may call it.',
      operationId: 'UserService_DeleteLinkedIdentity',
      responses: {
        '200': { description: 'OK', content: {} },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ user: v.string(), linkedIdentity: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/notifications',
    describeRoute({
      tags: ['UserService'],
      description:
        "ListUserNotifications lists a user's notifications. Only the user may call\n it. Notifications whose memos or space invitation the user can no longer\n read are left out.",
      operationId: 'UserService_ListUserNotifications',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(ListUserNotificationsResponseSchema) },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ user: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
          filter: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user/notifications/:notification',
    describeRoute({
      tags: ['UserService'],
      description:
        'DeleteUserNotification permanently deletes a notification. Only the\n receiver may call it.',
      operationId: 'UserService_DeleteUserNotification',
      responses: {
        '200': { description: 'OK', content: {} },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ user: v.string(), notification: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/users/:user/notifications/:notification',
    describeRoute({
      tags: ['UserService'],
      description:
        "UpdateUserNotification updates a notification's status. Only the receiver\n may call it.",
      operationId: 'UserService_UpdateUserNotification',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(UserNotificationSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ user: v.string(), notification: v.string() })),
    validator('query', v.partial(v.object({ updateMask: v.string() }))),
    validator('json', UserNotificationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/personalAccessTokens',
    describeRoute({
      tags: ['UserService'],
      description:
        "ListPersonalAccessTokens lists a user's personal access tokens (PATs),\n without their token values. PATs are long-lived tokens for API and script\n access, distinct from short-lived JWT access tokens. The user and admins\n may call it.",
      operationId: 'UserService_ListPersonalAccessTokens',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(ListPersonalAccessTokensResponseSchema) },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ user: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/:user/personalAccessTokens',
    describeRoute({
      tags: ['UserService'],
      description:
        'CreatePersonalAccessToken creates a personal access token for a user.\n Only the user may call it. The token value is returned only once, in the\n response.',
      operationId: 'UserService_CreatePersonalAccessToken',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(CreatePersonalAccessTokenResponseSchema) },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ user: v.string() })),
    validator('json', CreatePersonalAccessTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user/personalAccessTokens/:personalAccessToken',
    describeRoute({
      tags: ['UserService'],
      description:
        'DeletePersonalAccessToken deletes a personal access token, which stops\n working immediately. Only the owner may call it.',
      operationId: 'UserService_DeletePersonalAccessToken',
      responses: {
        '200': { description: 'OK', content: {} },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ user: v.string(), personalAccessToken: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/settings',
    describeRoute({
      tags: ['UserService'],
      description:
        'ListUserSettings lists the settings of a user. Only the user may call it.\n The GENERAL setting is always included, with defaults when it was never\n saved.',
      operationId: 'UserService_ListUserSettings',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListUserSettingsResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ user: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/settings/:setting',
    describeRoute({
      tags: ['UserService'],
      description: 'GetUserSetting gets a user setting. Only the user may call it.',
      operationId: 'UserService_GetUserSetting',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(UserSettingSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ user: v.string(), setting: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/users/:user/settings/:setting',
    describeRoute({
      tags: ['UserService'],
      description:
        'UpdateUserSetting updates a user setting. Only the user may call it, and\n only the GENERAL and TAGS settings can be updated.',
      operationId: 'UserService_UpdateUserSetting',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(UserSettingSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ user: v.string(), setting: v.string() })),
    validator('query', v.partial(v.object({ updateMask: v.string() }))),
    validator('json', UserSettingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/spaceInvitations',
    describeRoute({
      tags: ['SpaceService'],
      description:
        "ListUserSpaceInvitations lists the authenticated user's pending space\n invitations. A user cannot list another user's invitations.",
      operationId: 'SpaceService_ListUserSpaceInvitations',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(ListUserSpaceInvitationsResponseSchema) },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ user: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/stats',
    describeRoute({
      tags: ['UserService'],
      description:
        'ListUserStats returns memo statistics for every user who created at least\n one matching memo the caller can read. Use the parent users/- for all\n users, or users/{user} for one user.',
      operationId: 'UserService_ListUserStats',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListUserStatsResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ user: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          filter: v.string(),
          state: v.picklist(['STATE_UNSPECIFIED', 'NORMAL', 'ARCHIVED']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/usage',
    describeRoute({
      tags: ['UserService'],
      description:
        "GetUserUsage returns a user's usage and the usage limits in effect for the\n user. Only the user or an admin may call it.",
      operationId: 'UserService_GetUserUsage',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(UserUsageSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ user: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/views',
    describeRoute({
      tags: ['UserService'],
      description:
        "ListMemoViews lists a user's memo views. Each view is a named, reusable\n CEL filter (see MemoView.filter); pass its filter string directly to the\n ListMemos `filter` argument. Only the user may call it.",
      operationId: 'UserService_ListMemoViews',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListMemoViewsResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ user: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/:user/views',
    describeRoute({
      tags: ['UserService'],
      description: 'CreateMemoView creates a memo view for a user. Only the user may call it.',
      operationId: 'UserService_CreateMemoView',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(MemoViewSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ user: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          validateOnly: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('json', MemoViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/views/:view',
    describeRoute({
      tags: ['UserService'],
      description: 'GetMemoView gets a memo view. Only the owner may call it.',
      operationId: 'UserService_GetMemoView',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(MemoViewSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ user: v.string(), view: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user/views/:view',
    describeRoute({
      tags: ['UserService'],
      description: 'DeleteMemoView deletes a memo view. Only the owner may call it.',
      operationId: 'UserService_DeleteMemoView',
      responses: {
        '200': { description: 'OK', content: {} },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ user: v.string(), view: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/users/:user/views/:view',
    describeRoute({
      tags: ['UserService'],
      description: 'UpdateMemoView updates a memo view. Only the owner may call it.',
      operationId: 'UserService_UpdateMemoView',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(MemoViewSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ user: v.string(), view: v.string() })),
    validator('query', v.partial(v.object({ updateMask: v.string() }))),
    validator('json', MemoViewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/:user/views:reorder',
    describeRoute({
      tags: ['UserService'],
      description:
        "ReorderMemoViews sets the order of a user's memo views, which is the order\n ListMemoViews returns them in. Only the user may call it.",
      operationId: 'UserService_ReorderMemoViews',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ReorderMemoViewsResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ user: v.string() })),
    validator('json', ReorderMemoViewsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/webhooks',
    describeRoute({
      tags: ['UserService'],
      description: "ListUserWebhooks lists a user's webhooks. Only the user may call it.",
      operationId: 'UserService_ListUserWebhooks',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListUserWebhooksResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ user: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/:user/webhooks',
    describeRoute({
      tags: ['UserService'],
      description:
        'CreateUserWebhook creates a webhook for a user. Only the user may call it.\n The service generates a signing secret when none is given.',
      operationId: 'UserService_CreateUserWebhook',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(UserWebhookSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ user: v.string() })),
    validator('json', UserWebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/users/:user/webhooks/:webhook',
    describeRoute({
      tags: ['UserService'],
      description: 'DeleteUserWebhook deletes a webhook. Only the owner may call it.',
      operationId: 'UserService_DeleteUserWebhook',
      responses: {
        '200': { description: 'OK', content: {} },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ user: v.string(), webhook: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/users/:user/webhooks/:webhook',
    describeRoute({
      tags: ['UserService'],
      description: 'UpdateUserWebhook updates a webhook. Only the owner may call it.',
      operationId: 'UserService_UpdateUserWebhook',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(UserWebhookSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ user: v.string(), webhook: v.string() })),
    validator('query', v.partial(v.object({ updateMask: v.string() }))),
    validator('json', UserWebhookSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user/webhooks/:webhook:getSigningSecret',
    describeRoute({
      tags: ['UserService'],
      description:
        'GetUserWebhookSigningSecret returns the signing secret of a webhook. Only\n the owner may call it. The secret is returned only through this call; it\n is never included in List, Create or Update responses.',
      operationId: 'UserService_GetUserWebhookSigningSecret',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(GetUserWebhookSigningSecretResponseSchema) },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ user: v.string(), webhook: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/users/:user:getStats',
    describeRoute({
      tags: ['UserService'],
      description:
        "GetUserStats returns memo statistics for one user, counting the user's\n memos that the caller can read.",
      operationId: 'UserService_GetUserStats',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(UserStatsSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ user: v.string() })),
    validator('query', v.partial(v.object({ filter: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/:user:importMemos',
    describeRoute({
      tags: ['UserService'],
      description:
        "ImportMemos uploads a Memos export file in bounded chunks and imports it\n into the user's memos. The first call carries the spec and returns an\n upload_id; later calls carry that upload_id. A finishing call with\n validate_only returns the plan and keeps the archive staged; a finishing\n call without it imports and returns the report. Uploads are bound to the\n authenticated user, expire after 30 minutes of inactivity, and do not\n survive a server restart.",
      operationId: 'UserService_ImportMemos',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ImportMemosResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('param', v.object({ user: v.string() })),
    validator('json', ImportMemosRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users:batchGet',
    describeRoute({
      tags: ['UserService'],
      description:
        'BatchGetUsers gets active users by username. Usernames that match no\n active user are omitted from the response.',
      operationId: 'UserService_BatchGetUsers',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(BatchGetUsersResponseSchema) } },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(StatusSchema) } },
        },
      },
    }),
    validator('json', BatchGetUsersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
