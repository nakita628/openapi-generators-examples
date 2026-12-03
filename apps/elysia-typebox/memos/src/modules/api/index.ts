import { Elysia, t } from 'elysia'
import {
  AICapabilitySchema,
  AIProviderTypeInfoSchema,
  AttachmentSchema,
  BatchDeleteAttachmentsRequestSchema,
  BatchGetInstanceSettingsRequestSchema,
  BatchGetInstanceSettingsResponseSchema,
  BatchGetLinkMetadataRequestSchema,
  BatchGetLinkMetadataResponseSchema,
  BatchGetUsersRequestSchema,
  BatchGetUsersResponseSchema,
  ColorSchema,
  ConfigurationStatusSchema,
  ConfigurationStatusManagedResourceSchema,
  CreateLinkedIdentityRequestSchema,
  CreatePersonalAccessTokenRequestSchema,
  CreatePersonalAccessTokenResponseSchema,
  EmbeddingIndexStatusSchema,
  FieldMappingSchema,
  GeneralSettingCustomProfileSchema,
  GetCurrentUserResponseSchema,
  GoogleProtobufAnySchema,
  IdentityProviderSchema,
  IdentityProviderConfigSchema,
  InstanceProfileSchema,
  InstanceProfileAIFeaturesSchema,
  InstanceProfileChallengeSchema,
  InstanceSettingSchema,
  InstanceSettingAIProviderConfigSchema,
  InstanceSettingAISettingSchema,
  InstanceSettingAccessSettingSchema,
  InstanceSettingEmbeddingConfigSchema,
  InstanceSettingGeneralSettingSchema,
  InstanceSettingNotificationSettingSchema,
  InstanceSettingStorageSchema,
  InstanceSettingStorageSettingSchema,
  InstanceSettingTagMetadataSchema,
  InstanceSettingTagsSettingSchema,
  InstanceSettingTextGenerationConfigSchema,
  InstanceSettingTranscriptionConfigSchema,
  InstanceSettingUsageLimitsSettingSchema,
  InstanceStatsSchema,
  InstanceStatsDatabaseStatsSchema,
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
  LocationSchema,
  MediaCaptureTimeSchema,
  MediaLocationSchema,
  MediaMetadataSchema,
  MemoSchema,
  MemoRelationSchema,
  MemoRelationMemoRefSchema,
  MemoShareSchema,
  MemoViewSchema,
  MemoViewIconSchema,
  MemoPropertySchema,
  MotionMediaSchema,
  NotificationSettingEmailSettingSchema,
  OAuth2ConfigSchema,
  PersonalAccessTokenSchema,
  PhotoMetadataSchema,
  ReactionSchema,
  RefreshTokenRequestSchema,
  RefreshTokenResponseSchema,
  ReorderMemoViewsRequestSchema,
  ReorderMemoViewsResponseSchema,
  SemanticSearchMemosResponseSchema,
  SetMemoAttachmentsRequestSchema,
  SetMemoRelationsRequestSchema,
  SignInRequestSchema,
  SignInRequestPasswordCredentialsSchema,
  SignInRequestSsoCredentialsSchema,
  SignInResponseSchema,
  SpaceSchema,
  SpaceInvitationSchema,
  SpaceMemberSchema,
  SpaceIconSchema,
  StatusSchema,
  StorageSettingS3ConfigSchema,
  StorageS3ConfigSchema,
  SuggestTagsRequestSchema,
  SuggestTagsResponseSchema,
  TestInstanceEmailSettingRequestSchema,
  TranscribeRequestSchema,
  TranscribeResponseSchema,
  TranscriptionAudioSchema,
  UploadAttachmentRequestSchema,
  UploadAttachmentResponseSchema,
  UploadAttachmentSpecSchema,
  UpsertMemoReactionRequestSchema,
  UsageLimitsSettingUsageLimitSchema,
  UserSchema,
  UserNotificationSchema,
  UserNotificationMemoCommentPayloadSchema,
  UserNotificationMemoMentionPayloadSchema,
  UserNotificationSpaceInvitationPayloadSchema,
  UserSettingSchema,
  UserSettingEditorSettingSchema,
  UserSettingGeneralSettingSchema,
  UserSettingTagMetadataSchema,
  UserSettingTagsSettingSchema,
  UserSettingWebhooksSettingSchema,
  UserStatsSchema,
  UserStatsMemoTypeStatsSchema,
  UserUsageSchema,
  UserUsageLimitsSchema,
  UserWebhookSchema,
  VideoMetadataSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    AICapability: AICapabilitySchema,
    AIProviderTypeInfo: AIProviderTypeInfoSchema,
    Attachment: AttachmentSchema,
    BatchDeleteAttachmentsRequest: BatchDeleteAttachmentsRequestSchema,
    BatchGetInstanceSettingsRequest: BatchGetInstanceSettingsRequestSchema,
    BatchGetInstanceSettingsResponse: BatchGetInstanceSettingsResponseSchema,
    BatchGetLinkMetadataRequest: BatchGetLinkMetadataRequestSchema,
    BatchGetLinkMetadataResponse: BatchGetLinkMetadataResponseSchema,
    BatchGetUsersRequest: BatchGetUsersRequestSchema,
    BatchGetUsersResponse: BatchGetUsersResponseSchema,
    Color: ColorSchema,
    ConfigurationStatus: ConfigurationStatusSchema,
    ConfigurationStatusManagedResource: ConfigurationStatusManagedResourceSchema,
    CreateLinkedIdentityRequest: CreateLinkedIdentityRequestSchema,
    CreatePersonalAccessTokenRequest: CreatePersonalAccessTokenRequestSchema,
    CreatePersonalAccessTokenResponse: CreatePersonalAccessTokenResponseSchema,
    EmbeddingIndexStatus: EmbeddingIndexStatusSchema,
    FieldMapping: FieldMappingSchema,
    GeneralSettingCustomProfile: GeneralSettingCustomProfileSchema,
    GetCurrentUserResponse: GetCurrentUserResponseSchema,
    GoogleProtobufAny: GoogleProtobufAnySchema,
    IdentityProvider: IdentityProviderSchema,
    IdentityProviderConfig: IdentityProviderConfigSchema,
    InstanceProfile: InstanceProfileSchema,
    InstanceProfileAIFeatures: InstanceProfileAIFeaturesSchema,
    InstanceProfileChallenge: InstanceProfileChallengeSchema,
    InstanceSetting: InstanceSettingSchema,
    InstanceSettingAIProviderConfig: InstanceSettingAIProviderConfigSchema,
    InstanceSettingAISetting: InstanceSettingAISettingSchema,
    InstanceSettingAccessSetting: InstanceSettingAccessSettingSchema,
    InstanceSettingEmbeddingConfig: InstanceSettingEmbeddingConfigSchema,
    InstanceSettingGeneralSetting: InstanceSettingGeneralSettingSchema,
    InstanceSettingNotificationSetting: InstanceSettingNotificationSettingSchema,
    InstanceSettingStorage: InstanceSettingStorageSchema,
    InstanceSettingStorageSetting: InstanceSettingStorageSettingSchema,
    InstanceSettingTagMetadata: InstanceSettingTagMetadataSchema,
    InstanceSettingTagsSetting: InstanceSettingTagsSettingSchema,
    InstanceSettingTextGenerationConfig: InstanceSettingTextGenerationConfigSchema,
    InstanceSettingTranscriptionConfig: InstanceSettingTranscriptionConfigSchema,
    InstanceSettingUsageLimitsSetting: InstanceSettingUsageLimitsSettingSchema,
    InstanceStats: InstanceStatsSchema,
    InstanceStatsDatabaseStats: InstanceStatsDatabaseStatsSchema,
    LinkMetadata: LinkMetadataSchema,
    LinkedIdentity: LinkedIdentitySchema,
    ListAIProviderModelsResponse: ListAIProviderModelsResponseSchema,
    ListAIProviderTypesResponse: ListAIProviderTypesResponseSchema,
    ListAttachmentsResponse: ListAttachmentsResponseSchema,
    ListIdentityProvidersResponse: ListIdentityProvidersResponseSchema,
    ListLinkedIdentitiesResponse: ListLinkedIdentitiesResponseSchema,
    ListMemoAttachmentsResponse: ListMemoAttachmentsResponseSchema,
    ListMemoReactionsResponse: ListMemoReactionsResponseSchema,
    ListMemoRelationsResponse: ListMemoRelationsResponseSchema,
    ListMemoSharesResponse: ListMemoSharesResponseSchema,
    ListMemoViewsResponse: ListMemoViewsResponseSchema,
    ListMemosResponse: ListMemosResponseSchema,
    ListPersonalAccessTokensResponse: ListPersonalAccessTokensResponseSchema,
    ListSpaceInvitationsResponse: ListSpaceInvitationsResponseSchema,
    ListSpaceMembersResponse: ListSpaceMembersResponseSchema,
    ListSpacesResponse: ListSpacesResponseSchema,
    ListUserNotificationsResponse: ListUserNotificationsResponseSchema,
    ListUserSettingsResponse: ListUserSettingsResponseSchema,
    ListUserSpaceInvitationsResponse: ListUserSpaceInvitationsResponseSchema,
    ListUserStatsResponse: ListUserStatsResponseSchema,
    ListUserWebhooksResponse: ListUserWebhooksResponseSchema,
    ListUsersResponse: ListUsersResponseSchema,
    Location: LocationSchema,
    MediaCaptureTime: MediaCaptureTimeSchema,
    MediaLocation: MediaLocationSchema,
    MediaMetadata: MediaMetadataSchema,
    Memo: MemoSchema,
    MemoRelation: MemoRelationSchema,
    MemoRelationMemoRef: MemoRelationMemoRefSchema,
    MemoShare: MemoShareSchema,
    MemoView: MemoViewSchema,
    MemoViewIcon: MemoViewIconSchema,
    MemoProperty: MemoPropertySchema,
    MotionMedia: MotionMediaSchema,
    NotificationSettingEmailSetting: NotificationSettingEmailSettingSchema,
    OAuth2Config: OAuth2ConfigSchema,
    PersonalAccessToken: PersonalAccessTokenSchema,
    PhotoMetadata: PhotoMetadataSchema,
    Reaction: ReactionSchema,
    RefreshTokenRequest: RefreshTokenRequestSchema,
    RefreshTokenResponse: RefreshTokenResponseSchema,
    ReorderMemoViewsRequest: ReorderMemoViewsRequestSchema,
    ReorderMemoViewsResponse: ReorderMemoViewsResponseSchema,
    SemanticSearchMemosResponse: SemanticSearchMemosResponseSchema,
    SetMemoAttachmentsRequest: SetMemoAttachmentsRequestSchema,
    SetMemoRelationsRequest: SetMemoRelationsRequestSchema,
    SignInRequest: SignInRequestSchema,
    SignInRequestPasswordCredentials: SignInRequestPasswordCredentialsSchema,
    SignInRequestSsoCredentials: SignInRequestSsoCredentialsSchema,
    SignInResponse: SignInResponseSchema,
    Space: SpaceSchema,
    SpaceInvitation: SpaceInvitationSchema,
    SpaceMember: SpaceMemberSchema,
    SpaceIcon: SpaceIconSchema,
    Status: StatusSchema,
    StorageSettingS3Config: StorageSettingS3ConfigSchema,
    StorageS3Config: StorageS3ConfigSchema,
    SuggestTagsRequest: SuggestTagsRequestSchema,
    SuggestTagsResponse: SuggestTagsResponseSchema,
    TestInstanceEmailSettingRequest: TestInstanceEmailSettingRequestSchema,
    TranscribeRequest: TranscribeRequestSchema,
    TranscribeResponse: TranscribeResponseSchema,
    TranscriptionAudio: TranscriptionAudioSchema,
    UploadAttachmentRequest: UploadAttachmentRequestSchema,
    UploadAttachmentResponse: UploadAttachmentResponseSchema,
    UploadAttachmentSpec: UploadAttachmentSpecSchema,
    UpsertMemoReactionRequest: UpsertMemoReactionRequestSchema,
    UsageLimitsSettingUsageLimit: UsageLimitsSettingUsageLimitSchema,
    User: UserSchema,
    UserNotification: UserNotificationSchema,
    UserNotificationMemoCommentPayload: UserNotificationMemoCommentPayloadSchema,
    UserNotificationMemoMentionPayload: UserNotificationMemoMentionPayloadSchema,
    UserNotificationSpaceInvitationPayload: UserNotificationSpaceInvitationPayloadSchema,
    UserSetting: UserSettingSchema,
    UserSettingEditorSetting: UserSettingEditorSettingSchema,
    UserSettingGeneralSetting: UserSettingGeneralSettingSchema,
    UserSettingTagMetadata: UserSettingTagMetadataSchema,
    UserSettingTagsSetting: UserSettingTagsSettingSchema,
    UserSettingWebhooksSetting: UserSettingWebhooksSettingSchema,
    UserStats: UserStatsSchema,
    UserStatsMemoTypeStats: UserStatsMemoTypeStatsSchema,
    UserUsage: UserUsageSchema,
    UserUsageLimits: UserUsageLimitsSchema,
    UserWebhook: UserWebhookSchema,
    VideoMetadata: VideoMetadataSchema,
  })
  .get('/api/ai/embeddingIndexStatus', () => { throw new Error('Not implemented') }, {
    response: { 200: 'EmbeddingIndexStatus', default: 'Status' },
    detail: {
      tags: ['AIService'],
      description:
        'GetEmbeddingIndexStatus reports how far the instance has indexed its memos for\n MemoService.SemanticSearchMemos. The caller must be an administrator.',
      operationId: 'AIService_GetEmbeddingIndexStatus',
    },
  })
  .get('/api/ai/providerTypes', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListAIProviderTypesResponse', default: 'Status' },
    detail: {
      tags: ['AIService'],
      description:
        "ListAIProviderTypes describes the AI provider types this server supports: each type's default endpoint,\n key rules and capabilities. The caller must be an administrator.",
      operationId: 'AIService_ListAIProviderTypes',
    },
  })
  .get('/api/ai/providers/:providerId/models', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.AIService_ListAIProviderModelsParams,
    response: { 200: 'ListAIProviderModelsResponse', default: 'Status' },
    detail: {
      tags: ['AIService'],
      description:
        'ListAIProviderModels lists the models a configured provider reports. Errors carry the AI failure reasons of\n InstanceService.UpdateInstanceSetting. The caller must be an administrator.',
      operationId: 'AIService_ListAIProviderModels',
    },
  })
  .post('/api/ai:suggestTags', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SuggestTagsRequest',
    response: { 200: 'SuggestTagsResponse', default: 'Status' },
    detail: {
      tags: ['AIService'],
      description:
        "SuggestTags recommends tags for a Markdown draft, preferring the caller's existing vocabulary.",
      operationId: 'AIService_SuggestTags',
    },
  })
  .post('/api/ai:transcribe', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TranscribeRequest',
    response: { 200: 'TranscribeResponse', default: 'Status' },
    detail: {
      tags: ['AIService'],
      description:
        "Transcribe transcribes an audio file with the instance's configured\n transcription provider. The caller must be signed in, and requests are rate limited per user.",
      operationId: 'AIService_Transcribe',
    },
  })
  .get('/api/attachments', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.AttachmentService_ListAttachmentsQuery,
    response: { 200: 'ListAttachmentsResponse', default: 'Status' },
    detail: {
      tags: ['AttachmentService'],
      description:
        "ListAttachments lists attachments linked to memos the caller can read, plus the caller's unlinked uploads.",
      operationId: 'AttachmentService_ListAttachments',
    },
  })
  .post('/api/attachments', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.AttachmentService_CreateAttachmentQuery,
    body: 'Attachment',
    response: { 200: 'Attachment', default: 'Status' },
    detail: {
      tags: ['AttachmentService'],
      description: 'CreateAttachment creates an attachment from inline content.',
      operationId: 'AttachmentService_CreateAttachment',
    },
  })
  .get('/api/attachments/:attachment', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.AttachmentService_GetAttachmentParams,
    response: { 200: 'Attachment', default: 'Status' },
    detail: {
      tags: ['AttachmentService'],
      description:
        'GetAttachment gets an attachment by name. An unlinked attachment is visible only to its uploader and admins;\n a linked attachment follows the read access of its memo.',
      operationId: 'AttachmentService_GetAttachment',
    },
  })
  .delete('/api/attachments/:attachment', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.AttachmentService_DeleteAttachmentParams,
    response: { 200: t.Void(), default: 'Status' },
    detail: {
      tags: ['AttachmentService'],
      description: 'DeleteAttachment deletes an attachment uploaded by the caller.',
      operationId: 'AttachmentService_DeleteAttachment',
    },
  })
  .patch('/api/attachments/:attachment', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.AttachmentService_UpdateAttachmentParams,
    query: ApiModel.AttachmentService_UpdateAttachmentQuery,
    body: 'Attachment',
    response: { 200: 'Attachment', default: 'Status' },
    detail: {
      tags: ['AttachmentService'],
      description:
        'UpdateAttachment updates an attachment. Only `filename` can be updated. The caller must be the uploader or an\n admin.',
      operationId: 'AttachmentService_UpdateAttachment',
    },
  })
  .post('/api/attachments:batchDelete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchDeleteAttachmentsRequest',
    response: { 200: t.Void(), default: 'Status' },
    detail: {
      tags: ['AttachmentService'],
      description:
        'BatchDeleteAttachments deletes up to 100 attachments in one atomic request. The caller must be the uploader of\n each attachment or an admin.',
      operationId: 'AttachmentService_BatchDeleteAttachments',
    },
  })
  .post('/api/attachments:upload', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UploadAttachmentRequest',
    response: { 200: 'UploadAttachmentResponse', default: 'Status' },
    detail: {
      tags: ['AttachmentService'],
      description:
        'UploadAttachment uploads a file in bounded chunks. The first call carries the spec and returns an upload_id;\n later calls carry that upload_id. Uploads are bound to the authenticated user, expire after 30 minutes of\n inactivity, and do not survive a server restart.',
      operationId: 'AttachmentService_UploadAttachment',
    },
  })
  .get('/api/auth/me', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetCurrentUserResponse', default: 'Status' },
    detail: {
      tags: ['AuthService'],
      description:
        "GetCurrentUser returns the authenticated user, similar to OIDC's /userinfo endpoint.\n When the caller is not signed in or the account is no longer active, clears the refresh token cookie and returns\n UNAUTHENTICATED.",
      operationId: 'AuthService_GetCurrentUser',
    },
  })
  .post('/api/auth/refresh', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RefreshTokenRequest',
    response: { 200: 'RefreshTokenResponse', default: 'Status' },
    detail: {
      tags: ['AuthService'],
      description:
        'RefreshToken exchanges the refresh token for a new access token.\n The refresh token is read from the HttpOnly cookie and rotated: the old token is revoked and a new one with a\n fresh 30-day expiry is set in the cookie.\n Public, so it can be called after the access token has expired.',
      operationId: 'AuthService_RefreshToken',
    },
  })
  .post('/api/auth/signin', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SignInRequest',
    response: { 200: 'SignInResponse', default: 'Status' },
    detail: {
      tags: ['AuthService'],
      description:
        'SignIn authenticates a user with password or SSO credentials.\n On success, returns a short-lived access token and sets a refresh token in an HttpOnly cookie.\n Public. Attempts are rate limited. Archived users cannot sign in.',
      operationId: 'AuthService_SignIn',
    },
  })
  .post('/api/auth/signout', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), default: 'Status' },
    detail: {
      tags: ['AuthService'],
      description:
        'SignOut ends the current session.\n Revokes the refresh token from the cookie and clears the cookie.',
      operationId: 'AuthService_SignOut',
    },
  })
  .get('/api/identity-providers', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListIdentityProvidersResponse', default: 'Status' },
    detail: {
      tags: ['IdentityProviderService'],
      description:
        'ListIdentityProviders lists identity providers.\n Public, so the sign-in page can show SSO options. Client secrets are never returned.',
      operationId: 'IdentityProviderService_ListIdentityProviders',
    },
  })
  .post('/api/identity-providers', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.IdentityProviderService_CreateIdentityProviderQuery,
    body: 'IdentityProvider',
    response: { 200: 'IdentityProvider', default: 'Status' },
    detail: {
      tags: ['IdentityProviderService'],
      description:
        'CreateIdentityProvider creates an identity provider.\n Requires the admin role. Fails with FAILED_PRECONDITION when the ID belongs to a provider configured by the\n deployment.',
      operationId: 'IdentityProviderService_CreateIdentityProvider',
    },
  })
  .get('/api/identity-providers/:identity-provider', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.IdentityProviderService_GetIdentityProviderParams,
    response: { 200: 'IdentityProvider', default: 'Status' },
    detail: {
      tags: ['IdentityProviderService'],
      description:
        'GetIdentityProvider gets an identity provider.\n The client secret is never returned.',
      operationId: 'IdentityProviderService_GetIdentityProvider',
    },
  })
  .delete('/api/identity-providers/:identity-provider', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.IdentityProviderService_DeleteIdentityProviderParams,
    response: { 200: t.Void(), default: 'Status' },
    detail: {
      tags: ['IdentityProviderService'],
      description:
        'DeleteIdentityProvider deletes an identity provider.\n Requires the admin role. Providers configured by the deployment cannot be deleted. Fails with\n FAILED_PRECONDITION when password sign-in is disabled for regular users and no other effective provider remains.',
      operationId: 'IdentityProviderService_DeleteIdentityProvider',
    },
  })
  .patch('/api/identity-providers/:identity-provider', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.IdentityProviderService_UpdateIdentityProviderParams,
    query: ApiModel.IdentityProviderService_UpdateIdentityProviderQuery,
    body: 'IdentityProvider',
    response: { 200: 'IdentityProvider', default: 'Status' },
    detail: {
      tags: ['IdentityProviderService'],
      description:
        'UpdateIdentityProvider updates an identity provider.\n Requires the admin role. Providers configured by the deployment cannot be updated.',
      operationId: 'IdentityProviderService_UpdateIdentityProvider',
    },
  })
  .get('/api/instance/configuration', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ConfigurationStatus', default: 'Status' },
    detail: {
      tags: ['InstanceService'],
      description:
        'GetConfigurationStatus gets what declarative configuration manages: the managed resources and the last apply.\n Admin only. It carries resource names and field paths, never a configured value.',
      operationId: 'InstanceService_GetConfigurationStatus',
    },
  })
  .get('/api/instance/profile', () => { throw new Error('Not implemented') }, {
    response: { 200: 'InstanceProfile', default: 'Status' },
    detail: {
      tags: ['InstanceService'],
      description:
        'GetInstanceProfile gets the instance profile. Available without authentication, including on a private instance.',
      operationId: 'InstanceService_GetInstanceProfile',
    },
  })
  .post('/api/instance/settings/notification:testEmail', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TestInstanceEmailSettingRequest',
    response: { 200: t.Void(), default: 'Status' },
    detail: {
      tags: ['InstanceService'],
      description:
        'TestInstanceEmailSetting sends a test email with the provided or stored SMTP settings. Admin only.',
      operationId: 'InstanceService_TestInstanceEmailSetting',
    },
  })
  .post('/api/instance/settings:batchGet', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchGetInstanceSettingsRequest',
    response: { 200: 'BatchGetInstanceSettingsResponse', default: 'Status' },
    detail: {
      tags: ['InstanceService'],
      description:
        'BatchGetInstanceSettings gets up to 100 instance settings in request order, with the same access rules as\n GetInstanceSetting. The call fails if any setting cannot be returned.',
      operationId: 'InstanceService_BatchGetInstanceSettings',
    },
  })
  .get('/api/instance/stats', () => { throw new Error('Not implemented') }, {
    response: { 200: 'InstanceStats', default: 'Status' },
    detail: {
      tags: ['InstanceService'],
      description:
        'GetInstanceStats gets resource usage statistics for the instance. Admin only. Results are cached for 60 seconds.',
      operationId: 'InstanceService_GetInstanceStats',
    },
  })
  .get('/api/instance/:instance/*', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.InstanceService_GetInstanceSettingParams,
    response: { 200: 'InstanceSetting', default: 'Status' },
    detail: {
      tags: ['InstanceService'],
      description:
        'GetInstanceSetting gets an instance setting. Available without authentication, except STORAGE, NOTIFICATION,\n USAGE_LIMITS and AI, which are admin only.',
      operationId: 'InstanceService_GetInstanceSetting',
    },
  })
  .patch('/api/instance/:instance/*', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.InstanceService_UpdateInstanceSettingParams,
    query: ApiModel.InstanceService_UpdateInstanceSettingQuery,
    body: 'InstanceSetting',
    response: { 200: 'InstanceSetting', default: 'Status' },
    detail: {
      tags: ['InstanceService'],
      description:
        'UpdateInstanceSetting replaces an instance setting. Admin only. Fields declarative configuration manages cannot be\n changed. Empty write-only credentials keep the stored values.\n\n Saving the AI setting lists the models of each provider that is new or whose type, endpoint or key changed. A\n rejected key, an unreachable or redirecting endpoint, or no answer in time refuses the save with a\n google.rpc.ErrorInfo in the "memos.api" domain: AI_PROVIDER_AUTH_FAILED or AI_PROVIDER_REDIRECTED with\n FAILED_PRECONDITION, AI_PROVIDER_UNREACHABLE with UNAVAILABLE, AI_PROVIDER_TIMEOUT with DEADLINE_EXCEEDED.\n Metadata "upstream_status" carries the provider\'s HTTP status when there was one. Other provider answers do not\n refuse the save.',
      operationId: 'InstanceService_UpdateInstanceSetting',
    },
  })
  .get('/api/memos', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.MemoService_ListMemosQuery,
    response: { 200: 'ListMemosResponse', default: 'Status' },
    detail: {
      tags: ['MemoService'],
      description:
        'ListMemos lists the memos the caller can read, comments included. Narrow\n to top-level memos with the filter `parent == null`. Anonymous callers can\n list only when the instance allows public access.',
      operationId: 'MemoService_ListMemos',
    },
  })
  .post('/api/memos', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.MemoService_CreateMemoQuery,
    body: 'Memo',
    response: { 200: 'Memo', default: 'Status' },
    detail: {
      tags: ['MemoService'],
      description:
        'CreateMemo creates a memo owned by the authenticated user. The request body\n is a Memo; set its Markdown content and visibility (defaults to PRIVATE).\n Set memo.parent to create a comment on that memo, which must be readable by\n the caller and not archived. Requires authentication.',
      operationId: 'MemoService_CreateMemo',
    },
  })
  .get('/api/memos/-/linkMetadata', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.MemoService_GetLinkMetadataQuery,
    response: { 200: 'LinkMetadata', default: 'Status' },
    detail: {
      tags: ['MemoService'],
      description: 'GetLinkMetadata fetches the title, description, and image of a link.',
      operationId: 'MemoService_GetLinkMetadata',
    },
  })
  .post('/api/memos/-/linkMetadata:batchGet', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchGetLinkMetadataRequest',
    response: { 200: 'BatchGetLinkMetadataResponse', default: 'Status' },
    detail: {
      tags: ['MemoService'],
      description: 'BatchGetLinkMetadata fetches the metadata of up to 10 links.',
      operationId: 'MemoService_BatchGetLinkMetadata',
    },
  })
  .get('/api/memos/:memo', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.MemoService_GetMemoParams,
    response: { 200: 'Memo', default: 'Status' },
    detail: {
      tags: ['MemoService'],
      description: 'GetMemo gets a memo. Requires read access to the memo.',
      operationId: 'MemoService_GetMemo',
    },
  })
  .delete('/api/memos/:memo', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.MemoService_DeleteMemoParams,
    query: ApiModel.MemoService_DeleteMemoQuery,
    response: { 200: t.Void(), default: 'Status' },
    detail: {
      tags: ['MemoService'],
      description:
        'DeleteMemo deletes the named memo and its comment subtree, including nested\n replies and their owned resources. It removes incident relations for all\n deleted memos. Requires the memo creator or an instance administrator.',
      operationId: 'MemoService_DeleteMemo',
    },
  })
  .patch('/api/memos/:memo', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.MemoService_UpdateMemoParams,
    query: ApiModel.MemoService_UpdateMemoQuery,
    body: 'Memo',
    response: { 200: 'Memo', default: 'Status' },
    detail: {
      tags: ['MemoService'],
      description:
        'UpdateMemo updates the memo fields listed in update_mask. Requires the memo\n creator or an instance administrator.',
      operationId: 'MemoService_UpdateMemo',
    },
  })
  .get('/api/memos/:memo/attachments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.MemoService_ListMemoAttachmentsParams,
    query: ApiModel.MemoService_ListMemoAttachmentsQuery,
    response: { 200: 'ListMemoAttachmentsResponse', default: 'Status' },
    detail: {
      tags: ['MemoService'],
      description:
        'ListMemoAttachments lists the attachments of a memo. Requires read access\n to the memo.',
      operationId: 'MemoService_ListMemoAttachments',
    },
  })
  .patch('/api/memos/:memo/attachments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.MemoService_SetMemoAttachmentsParams,
    body: 'SetMemoAttachmentsRequest',
    response: { 200: t.Void(), default: 'Status' },
    detail: {
      tags: ['MemoService'],
      description:
        'SetMemoAttachments replaces the full set of attachments on a memo with the\n provided list (not an append). Pass the complete desired set; an empty list\n clears all attachments. Idempotent. Requires the memo creator or an\n instance administrator.',
      operationId: 'MemoService_SetMemoAttachments',
    },
  })
  .get('/api/memos/:memo/reactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.MemoService_ListMemoReactionsParams,
    query: ApiModel.MemoService_ListMemoReactionsQuery,
    response: { 200: 'ListMemoReactionsResponse', default: 'Status' },
    detail: {
      tags: ['MemoService'],
      description:
        'ListMemoReactions lists the reactions on a memo. Requires read access to\n the memo.',
      operationId: 'MemoService_ListMemoReactions',
    },
  })
  .post('/api/memos/:memo/reactions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.MemoService_UpsertMemoReactionParams,
    body: 'UpsertMemoReactionRequest',
    response: { 200: 'Reaction', default: 'Status' },
    detail: {
      tags: ['MemoService'],
      description:
        "UpsertMemoReaction adds or updates the authenticated user's reaction on a\n memo. Requires read access to the memo.",
      operationId: 'MemoService_UpsertMemoReaction',
    },
  })
  .delete('/api/memos/:memo/reactions/:reaction', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.MemoService_DeleteMemoReactionParams,
    response: { 200: t.Void(), default: 'Status' },
    detail: {
      tags: ['MemoService'],
      description:
        'DeleteMemoReaction deletes a reaction. Requires the reaction creator or an\n instance administrator.',
      operationId: 'MemoService_DeleteMemoReaction',
    },
  })
  .get('/api/memos/:memo/relations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.MemoService_ListMemoRelationsParams,
    query: ApiModel.MemoService_ListMemoRelationsQuery,
    response: { 200: 'ListMemoRelationsResponse', default: 'Status' },
    detail: {
      tags: ['MemoService'],
      description:
        'ListMemoRelations lists the relations of a memo in both directions.\n Requires read access to the memo.',
      operationId: 'MemoService_ListMemoRelations',
    },
  })
  .patch('/api/memos/:memo/relations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.MemoService_SetMemoRelationsParams,
    body: 'SetMemoRelationsRequest',
    response: { 200: t.Void(), default: 'Status' },
    detail: {
      tags: ['MemoService'],
      description:
        'SetMemoRelations replaces the full set of relations on a memo with the\n provided list. An empty list clears them. Requires the memo creator or an\n instance administrator.',
      operationId: 'MemoService_SetMemoRelations',
    },
  })
  .get('/api/memos/:memo/shares', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.MemoService_ListMemoSharesParams,
    response: { 200: 'ListMemoSharesResponse', default: 'Status' },
    detail: {
      tags: ['MemoService'],
      description:
        'ListMemoShares lists all share links for a memo. Requires the memo creator\n or an instance administrator.',
      operationId: 'MemoService_ListMemoShares',
    },
  })
  .post('/api/memos/:memo/shares', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.MemoService_CreateMemoShareParams,
    body: 'MemoShare',
    response: { 200: 'MemoShare', default: 'Status' },
    detail: {
      tags: ['MemoService'],
      description:
        'CreateMemoShare creates a share link for a memo. Requires the memo creator\n or an instance administrator. Only active memos without SPACE visibility\n can be shared.',
      operationId: 'MemoService_CreateMemoShare',
    },
  })
  .delete('/api/memos/:memo/shares/:share', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.MemoService_DeleteMemoShareParams,
    response: { 200: t.Void(), default: 'Status' },
    detail: {
      tags: ['MemoService'],
      description:
        'DeleteMemoShare revokes a share link. Requires the memo creator or an\n instance administrator.',
      operationId: 'MemoService_DeleteMemoShare',
    },
  })
  .get('/api/memos:semanticSearch', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.MemoService_SemanticSearchMemosQuery,
    response: { 200: 'SemanticSearchMemosResponse', default: 'Status' },
    detail: {
      tags: ['MemoService'],
      description:
        'SemanticSearchMemos lists the memos closest in meaning to a phrase or a\n natural-language description, closest first, among the memos the caller can\n read. It does not match words; use ListMemos with a content.contains filter\n for that. Requires authentication and an embedding model on the instance.',
      operationId: 'MemoService_SemanticSearchMemos',
    },
  })
  .get('/api/shares/:shareToken/memo', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.MemoService_GetSharedMemoParams,
    response: { 200: 'Memo', default: 'Status' },
    detail: {
      tags: ['MemoService'],
      description:
        'GetSharedMemo resolves a share token to its memo. No authentication is\n required. Returns NOT_FOUND if the token is invalid or expired.',
      operationId: 'MemoService_GetSharedMemo',
    },
  })
  .get('/api/spaces', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.SpaceService_ListSpacesQuery,
    response: { 200: 'ListSpacesResponse', default: 'Status' },
    detail: {
      tags: ['SpaceService'],
      description: 'ListSpaces lists the spaces of which the authenticated caller is a member.',
      operationId: 'SpaceService_ListSpaces',
    },
  })
  .post('/api/spaces', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.SpaceService_CreateSpaceQuery,
    body: 'Space',
    response: { 200: 'Space', default: 'Status' },
    detail: {
      tags: ['SpaceService'],
      description:
        'CreateSpace creates a space and makes the authenticated caller its first\n administrator.',
      operationId: 'SpaceService_CreateSpace',
    },
  })
  .get('/api/spaces/:space', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.SpaceService_GetSpaceParams,
    response: { 200: 'Space', default: 'Status' },
    detail: {
      tags: ['SpaceService'],
      description:
        'GetSpace gets a space of which the authenticated caller is a member.\n Spaces the caller is not a member of are reported as not found.',
      operationId: 'SpaceService_GetSpace',
    },
  })
  .delete('/api/spaces/:space', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.SpaceService_DeleteSpaceParams,
    response: { 200: t.Void(), default: 'Status' },
    detail: {
      tags: ['SpaceService'],
      description:
        'DeleteSpace permanently deletes a space and every memo currently placed\n in it. It never follows memo relations to other memos. Only a space\n administrator can delete a space.',
      operationId: 'SpaceService_DeleteSpace',
    },
  })
  .patch('/api/spaces/:space', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.SpaceService_UpdateSpaceParams,
    query: ApiModel.SpaceService_UpdateSpaceQuery,
    body: 'Space',
    response: { 200: 'Space', default: 'Status' },
    detail: {
      tags: ['SpaceService'],
      description:
        'UpdateSpace updates space metadata. Only a space administrator can update\n a space.',
      operationId: 'SpaceService_UpdateSpace',
    },
  })
  .get('/api/spaces/:space/invitations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.SpaceService_ListSpaceInvitationsParams,
    query: ApiModel.SpaceService_ListSpaceInvitationsQuery,
    response: { 200: 'ListSpaceInvitationsResponse', default: 'Status' },
    detail: {
      tags: ['SpaceService'],
      description:
        'ListSpaceInvitations lists the pending invitations for a space. Only a\n space administrator can list them.',
      operationId: 'SpaceService_ListSpaceInvitations',
    },
  })
  .post('/api/spaces/:space/invitations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.SpaceService_CreateSpaceInvitationParams,
    body: 'SpaceInvitation',
    response: { 200: 'SpaceInvitation', default: 'Status' },
    detail: {
      tags: ['SpaceService'],
      description:
        'CreateSpaceInvitation invites an existing active user to a space. Only a\n space administrator can invite. The invitee gets no space access until\n they accept.',
      operationId: 'SpaceService_CreateSpaceInvitation',
    },
  })
  .get('/api/spaces/:space/invitations/:invitation', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.SpaceService_GetSpaceInvitationParams,
    response: { 200: 'SpaceInvitation', default: 'Status' },
    detail: {
      tags: ['SpaceService'],
      description:
        'GetSpaceInvitation gets one pending invitation. Only the invitee or a\n space administrator can get it.',
      operationId: 'SpaceService_GetSpaceInvitation',
    },
  })
  .delete('/api/spaces/:space/invitations/:invitation', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.SpaceService_DeleteSpaceInvitationParams,
    response: { 200: t.Void(), default: 'Status' },
    detail: {
      tags: ['SpaceService'],
      description:
        'DeleteSpaceInvitation revokes a pending invitation. Only a space\n administrator can revoke it.',
      operationId: 'SpaceService_DeleteSpaceInvitation',
    },
  })
  .get('/api/spaces/:space/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.SpaceService_ListSpaceMembersParams,
    query: ApiModel.SpaceService_ListSpaceMembersQuery,
    response: { 200: 'ListSpaceMembersResponse', default: 'Status' },
    detail: {
      tags: ['SpaceService'],
      description:
        'ListSpaceMembers lists the members of a space. The caller must be a member\n of the space.',
      operationId: 'SpaceService_ListSpaceMembers',
    },
  })
  .get('/api/spaces/:space/members/:member', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.SpaceService_GetSpaceMemberParams,
    response: { 200: 'SpaceMember', default: 'Status' },
    detail: {
      tags: ['SpaceService'],
      description:
        'GetSpaceMember gets one membership in a space. The caller must be a member\n of the space.',
      operationId: 'SpaceService_GetSpaceMember',
    },
  })
  .delete('/api/spaces/:space/members/:member', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.SpaceService_DeleteSpaceMemberParams,
    response: { 200: t.Void(), default: 'Status' },
    detail: {
      tags: ['SpaceService'],
      description:
        'DeleteSpaceMember removes a member. A space administrator can remove any\n member, and a member may delete their own membership to leave the space.\n A space must keep at least one administrator.',
      operationId: 'SpaceService_DeleteSpaceMember',
    },
  })
  .patch('/api/spaces/:space/members/:member', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.SpaceService_UpdateSpaceMemberParams,
    query: ApiModel.SpaceService_UpdateSpaceMemberQuery,
    body: 'SpaceMember',
    response: { 200: 'SpaceMember', default: 'Status' },
    detail: {
      tags: ['SpaceService'],
      description:
        "UpdateSpaceMember changes a member's space role. Only a space administrator\n can change roles, and a space must keep at least one administrator.",
      operationId: 'SpaceService_UpdateSpaceMember',
    },
  })
  .get('/api/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.UserService_ListUsersQuery,
    response: { 200: 'ListUsersResponse', default: 'Status' },
    detail: {
      tags: ['UserService'],
      description: 'ListUsers lists users in every state. Only admins may call it.',
      operationId: 'UserService_ListUsers',
    },
  })
  .post('/api/users', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.UserService_CreateUserQuery,
    body: 'User',
    response: { 200: 'User', default: 'Status' },
    detail: {
      tags: ['UserService'],
      description:
        'CreateUser creates a user. The first user of an instance becomes an admin.\n Otherwise, unless an admin calls it, the instance must allow user\n registration and password sign-up, and the new user gets the USER role.',
      operationId: 'UserService_CreateUser',
    },
  })
  .get('/api/users/:user', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UserService_GetUserParams,
    query: ApiModel.UserService_GetUserQuery,
    response: { 200: 'User', default: 'Status' },
    detail: {
      tags: ['UserService'],
      description: 'GetUser gets a user by resource name.',
      operationId: 'UserService_GetUser',
    },
  })
  .delete('/api/users/:user', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UserService_DeleteUserParams,
    query: ApiModel.UserService_DeleteUserQuery,
    response: { 200: t.Void(), default: 'Status' },
    detail: {
      tags: ['UserService'],
      description:
        'DeleteUser deletes a user. Users may delete themselves; admins may delete\n anyone. A user who belongs to any space cannot be deleted.',
      operationId: 'UserService_DeleteUser',
    },
  })
  .patch('/api/users/:user', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UserService_UpdateUserParams,
    query: ApiModel.UserService_UpdateUserQuery,
    body: 'User',
    response: { 200: 'User', default: 'Status' },
    detail: {
      tags: ['UserService'],
      description:
        "UpdateUser updates a user. Users may update themselves; admins may update\n anyone. Changing the password ends the user's other sessions.",
      operationId: 'UserService_UpdateUser',
    },
  })
  .get('/api/users/:user/linkedIdentities', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UserService_ListLinkedIdentitiesParams,
    response: { 200: 'ListLinkedIdentitiesResponse', default: 'Status' },
    detail: {
      tags: ['UserService'],
      description:
        'ListLinkedIdentities lists the SSO identities linked to a user. The user\n and admins may call it.',
      operationId: 'UserService_ListLinkedIdentities',
    },
  })
  .post('/api/users/:user/linkedIdentities', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UserService_CreateLinkedIdentityParams,
    body: 'CreateLinkedIdentityRequest',
    response: { 200: 'LinkedIdentity', default: 'Status' },
    detail: {
      tags: ['UserService'],
      description:
        'CreateLinkedIdentity completes an OAuth flow and links the resulting SSO\n identity to the authenticated user, who must be the parent.',
      operationId: 'UserService_CreateLinkedIdentity',
    },
  })
  .get('/api/users/:user/linkedIdentities/:linkedIdentity', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UserService_GetLinkedIdentityParams,
    response: { 200: 'LinkedIdentity', default: 'Status' },
    detail: {
      tags: ['UserService'],
      description:
        'GetLinkedIdentity gets an SSO identity linked to a user. The user and\n admins may call it.',
      operationId: 'UserService_GetLinkedIdentity',
    },
  })
  .delete('/api/users/:user/linkedIdentities/:linkedIdentity', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UserService_DeleteLinkedIdentityParams,
    response: { 200: t.Void(), default: 'Status' },
    detail: {
      tags: ['UserService'],
      description:
        'DeleteLinkedIdentity unlinks an SSO identity from a user. The user and\n admins may call it.',
      operationId: 'UserService_DeleteLinkedIdentity',
    },
  })
  .get('/api/users/:user/notifications', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UserService_ListUserNotificationsParams,
    query: ApiModel.UserService_ListUserNotificationsQuery,
    response: { 200: 'ListUserNotificationsResponse', default: 'Status' },
    detail: {
      tags: ['UserService'],
      description:
        "ListUserNotifications lists a user's notifications. Only the user may call\n it. Notifications whose memos or space invitation the user can no longer\n read are left out.",
      operationId: 'UserService_ListUserNotifications',
    },
  })
  .delete('/api/users/:user/notifications/:notification', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UserService_DeleteUserNotificationParams,
    response: { 200: t.Void(), default: 'Status' },
    detail: {
      tags: ['UserService'],
      description:
        'DeleteUserNotification permanently deletes a notification. Only the\n receiver may call it.',
      operationId: 'UserService_DeleteUserNotification',
    },
  })
  .patch('/api/users/:user/notifications/:notification', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UserService_UpdateUserNotificationParams,
    query: ApiModel.UserService_UpdateUserNotificationQuery,
    body: 'UserNotification',
    response: { 200: 'UserNotification', default: 'Status' },
    detail: {
      tags: ['UserService'],
      description:
        "UpdateUserNotification updates a notification's status. Only the receiver\n may call it.",
      operationId: 'UserService_UpdateUserNotification',
    },
  })
  .get('/api/users/:user/personalAccessTokens', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UserService_ListPersonalAccessTokensParams,
    query: ApiModel.UserService_ListPersonalAccessTokensQuery,
    response: { 200: 'ListPersonalAccessTokensResponse', default: 'Status' },
    detail: {
      tags: ['UserService'],
      description:
        "ListPersonalAccessTokens lists a user's personal access tokens (PATs),\n without their token values. PATs are long-lived tokens for API and script\n access, distinct from short-lived JWT access tokens. The user and admins\n may call it.",
      operationId: 'UserService_ListPersonalAccessTokens',
    },
  })
  .post('/api/users/:user/personalAccessTokens', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UserService_CreatePersonalAccessTokenParams,
    body: 'CreatePersonalAccessTokenRequest',
    response: { 200: 'CreatePersonalAccessTokenResponse', default: 'Status' },
    detail: {
      tags: ['UserService'],
      description:
        'CreatePersonalAccessToken creates a personal access token for a user.\n Only the user may call it. The token value is returned only once, in the\n response.',
      operationId: 'UserService_CreatePersonalAccessToken',
    },
  })
  .delete('/api/users/:user/personalAccessTokens/:personalAccessToken', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UserService_DeletePersonalAccessTokenParams,
    response: { 200: t.Void(), default: 'Status' },
    detail: {
      tags: ['UserService'],
      description:
        'DeletePersonalAccessToken deletes a personal access token, which stops\n working immediately. Only the owner may call it.',
      operationId: 'UserService_DeletePersonalAccessToken',
    },
  })
  .get('/api/users/:user/settings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UserService_ListUserSettingsParams,
    query: ApiModel.UserService_ListUserSettingsQuery,
    response: { 200: 'ListUserSettingsResponse', default: 'Status' },
    detail: {
      tags: ['UserService'],
      description:
        'ListUserSettings lists the settings of a user. Only the user may call it.\n The GENERAL setting is always included, with defaults when it was never\n saved.',
      operationId: 'UserService_ListUserSettings',
    },
  })
  .get('/api/users/:user/settings/:setting', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UserService_GetUserSettingParams,
    response: { 200: 'UserSetting', default: 'Status' },
    detail: {
      tags: ['UserService'],
      description: 'GetUserSetting gets a user setting. Only the user may call it.',
      operationId: 'UserService_GetUserSetting',
    },
  })
  .patch('/api/users/:user/settings/:setting', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UserService_UpdateUserSettingParams,
    query: ApiModel.UserService_UpdateUserSettingQuery,
    body: 'UserSetting',
    response: { 200: 'UserSetting', default: 'Status' },
    detail: {
      tags: ['UserService'],
      description:
        'UpdateUserSetting updates a user setting. Only the user may call it, and\n only the GENERAL and TAGS settings can be updated.',
      operationId: 'UserService_UpdateUserSetting',
    },
  })
  .get('/api/users/:user/spaceInvitations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.SpaceService_ListUserSpaceInvitationsParams,
    query: ApiModel.SpaceService_ListUserSpaceInvitationsQuery,
    response: { 200: 'ListUserSpaceInvitationsResponse', default: 'Status' },
    detail: {
      tags: ['SpaceService'],
      description:
        "ListUserSpaceInvitations lists the authenticated user's pending space\n invitations. A user cannot list another user's invitations.",
      operationId: 'SpaceService_ListUserSpaceInvitations',
    },
  })
  .get('/api/users/:user/stats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UserService_ListUserStatsParams,
    query: ApiModel.UserService_ListUserStatsQuery,
    response: { 200: 'ListUserStatsResponse', default: 'Status' },
    detail: {
      tags: ['UserService'],
      description:
        'ListUserStats returns memo statistics for every user who created at least\n one matching memo the caller can read. Use the parent users/- for all\n users, or users/{user} for one user.',
      operationId: 'UserService_ListUserStats',
    },
  })
  .get('/api/users/:user/usage', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UserService_GetUserUsageParams,
    response: { 200: 'UserUsage', default: 'Status' },
    detail: {
      tags: ['UserService'],
      description:
        "GetUserUsage returns a user's usage and the usage limits in effect for the\n user. Only the user or an admin may call it.",
      operationId: 'UserService_GetUserUsage',
    },
  })
  .get('/api/users/:user/views', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UserService_ListMemoViewsParams,
    response: { 200: 'ListMemoViewsResponse', default: 'Status' },
    detail: {
      tags: ['UserService'],
      description:
        "ListMemoViews lists a user's memo views. Each view is a named, reusable\n CEL filter (see MemoView.filter); pass its filter string directly to the\n ListMemos `filter` argument. Only the user may call it.",
      operationId: 'UserService_ListMemoViews',
    },
  })
  .post('/api/users/:user/views', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UserService_CreateMemoViewParams,
    query: ApiModel.UserService_CreateMemoViewQuery,
    body: 'MemoView',
    response: { 200: 'MemoView', default: 'Status' },
    detail: {
      tags: ['UserService'],
      description: 'CreateMemoView creates a memo view for a user. Only the user may call it.',
      operationId: 'UserService_CreateMemoView',
    },
  })
  .get('/api/users/:user/views/:view', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UserService_GetMemoViewParams,
    response: { 200: 'MemoView', default: 'Status' },
    detail: {
      tags: ['UserService'],
      description: 'GetMemoView gets a memo view. Only the owner may call it.',
      operationId: 'UserService_GetMemoView',
    },
  })
  .delete('/api/users/:user/views/:view', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UserService_DeleteMemoViewParams,
    response: { 200: t.Void(), default: 'Status' },
    detail: {
      tags: ['UserService'],
      description: 'DeleteMemoView deletes a memo view. Only the owner may call it.',
      operationId: 'UserService_DeleteMemoView',
    },
  })
  .patch('/api/users/:user/views/:view', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UserService_UpdateMemoViewParams,
    query: ApiModel.UserService_UpdateMemoViewQuery,
    body: 'MemoView',
    response: { 200: 'MemoView', default: 'Status' },
    detail: {
      tags: ['UserService'],
      description: 'UpdateMemoView updates a memo view. Only the owner may call it.',
      operationId: 'UserService_UpdateMemoView',
    },
  })
  .post('/api/users/:user/views:reorder', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UserService_ReorderMemoViewsParams,
    body: 'ReorderMemoViewsRequest',
    response: { 200: 'ReorderMemoViewsResponse', default: 'Status' },
    detail: {
      tags: ['UserService'],
      description:
        "ReorderMemoViews sets the order of a user's memo views, which is the order\n ListMemoViews returns them in. Only the user may call it.",
      operationId: 'UserService_ReorderMemoViews',
    },
  })
  .get('/api/users/:user/webhooks', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UserService_ListUserWebhooksParams,
    response: { 200: 'ListUserWebhooksResponse', default: 'Status' },
    detail: {
      tags: ['UserService'],
      description: "ListUserWebhooks lists a user's webhooks. Only the user may call it.",
      operationId: 'UserService_ListUserWebhooks',
    },
  })
  .post('/api/users/:user/webhooks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UserService_CreateUserWebhookParams,
    body: 'UserWebhook',
    response: { 200: 'UserWebhook', default: 'Status' },
    detail: {
      tags: ['UserService'],
      description:
        'CreateUserWebhook creates a webhook for a user. Only the user may call it.\n The service generates a signing secret when none is given.',
      operationId: 'UserService_CreateUserWebhook',
    },
  })
  .delete('/api/users/:user/webhooks/:webhook', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UserService_DeleteUserWebhookParams,
    response: { 200: t.Void(), default: 'Status' },
    detail: {
      tags: ['UserService'],
      description: 'DeleteUserWebhook deletes a webhook. Only the owner may call it.',
      operationId: 'UserService_DeleteUserWebhook',
    },
  })
  .patch('/api/users/:user/webhooks/:webhook', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UserService_UpdateUserWebhookParams,
    query: ApiModel.UserService_UpdateUserWebhookQuery,
    body: 'UserWebhook',
    response: { 200: 'UserWebhook', default: 'Status' },
    detail: {
      tags: ['UserService'],
      description: 'UpdateUserWebhook updates a webhook. Only the owner may call it.',
      operationId: 'UserService_UpdateUserWebhook',
    },
  })
  .post('/api/users:batchGet', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchGetUsersRequest',
    response: { 200: 'BatchGetUsersResponse', default: 'Status' },
    detail: {
      tags: ['UserService'],
      description:
        'BatchGetUsers gets active users by username. Usernames that match no\n active user are omitted from the response.',
      operationId: 'UserService_BatchGetUsers',
    },
  })
