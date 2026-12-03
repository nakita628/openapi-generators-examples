import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AttachmentSchema,
  BatchDeleteAttachmentsRequestSchema,
  BatchGetInstanceSettingsRequestSchema,
  BatchGetInstanceSettingsResponseSchema,
  BatchGetLinkMetadataRequestSchema,
  BatchGetLinkMetadataResponseSchema,
  BatchGetUsersRequestSchema,
  BatchGetUsersResponseSchema,
  ConfigurationStatusSchema,
  CreatePersonalAccessTokenResponseSchema,
  EmbeddingIndexStatusSchema,
  GetCurrentUserResponseSchema,
  GetUserWebhookSigningSecretResponseSchema,
  IdentityProviderConfigSchema,
  IdentityProviderSchema,
  ImportMemosResponseSchema,
  ImportMemosSpecSchema,
  InstanceProfileSchema,
  InstanceSettingAISettingSchema,
  InstanceSettingAccessSettingSchema,
  InstanceSettingGeneralSettingSchema,
  InstanceSettingNotificationSettingSchema,
  InstanceSettingSchema,
  InstanceSettingStorageSettingSchema,
  InstanceSettingTagsSettingSchema,
  InstanceSettingUsageLimitsSettingSchema,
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
  LocationSchema,
  MediaMetadataSchema,
  MemoPropertySchema,
  MemoRelationSchema,
  MemoSchema,
  MemoShareSchema,
  MemoViewIconSchema,
  MemoViewSchema,
  MotionMediaSchema,
  ReactionSchema,
  RefreshTokenRequestSchema,
  RefreshTokenResponseSchema,
  ReorderMemoViewsResponseSchema,
  SemanticSearchMemosResponseSchema,
  SignInRequestSchema,
  SignInResponseSchema,
  SpaceIconSchema,
  SpaceInvitationSchema,
  SpaceMemberSchema,
  SpaceSchema,
  SuggestTagsRequestSchema,
  SuggestTagsResponseSchema,
  TestInstanceEmailSettingRequestSchema,
  TranscribeRequestSchema,
  TranscribeResponseSchema,
  UploadAttachmentRequestSchema,
  UploadAttachmentResponseSchema,
  UserNotificationMemoCommentPayloadSchema,
  UserNotificationMemoMentionPayloadSchema,
  UserNotificationSchema,
  UserNotificationSpaceInvitationPayloadSchema,
  UserSchema,
  UserSettingEditorSettingSchema,
  UserSettingGeneralSettingSchema,
  UserSettingSchema,
  UserSettingTagsSettingSchema,
  UserSettingWebhooksSettingSchema,
  UserStatsSchema,
  UserUsageSchema,
  UserWebhookSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiAiEmbeddingIndexStatus: t.procedure.output(EmbeddingIndexStatusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAiProviderTypes: t.procedure.output(ListAIProviderTypesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAiProvidersProviderIdModels: t.procedure
    .input(type({ providerId: 'string' }))
    .output(ListAIProviderModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAiSuggestTags: t.procedure
    .input(SuggestTagsRequestSchema)
    .output(SuggestTagsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAiTranscribe: t.procedure
    .input(TranscribeRequestSchema)
    .output(TranscribeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAttachments: t.procedure
    .input(
      type({
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageToken?': 'string',
        'filter?': 'string',
        'orderBy?': 'string',
      }),
    )
    .output(ListAttachmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAttachments: t.procedure
    .input(
      type({
        'attachmentId?': 'string',
        'name?': type('string').describe(
          'Identifier. The resource name of the attachment.\n Format: attachments/{attachment}',
        ),
        'creator?': type('string').describe(
          'Output only. The user who uploaded the attachment, which may differ from the creator of the linked memo.\n Format: users/{user}',
        ),
        filename: type('string').describe('Required. The filename of the attachment.'),
        type: type('string').describe(
          'Required. The MIME type of the attachment. If empty on create, the service detects it from the filename and\n content.',
        ),
        'content?': type('string').describe('Input only. The content of the attachment.'),
        'externalLink?': type('string').describe(
          'Optional. The external link of the attachment. Set only for externally stored attachments; ignored on create.',
        ),
        'motionMedia?': MotionMediaSchema.describe(
          'Optional. Motion photo metadata. Clients may only supply Apple Live Photo metadata; the service detects Android\n motion photos in JPEG content.',
        ),
        'mediaMetadata?': MediaMetadataSchema.describe(
          'Optional. Normalized media metadata supplied by the client at creation time. Immutable after creation.',
        ),
        'memo?': type('string').describe(
          'Optional. The memo the attachment is linked to. On create, the caller must be able to manage the memo.\n Format: memos/{memo}',
        ),
        'size?': type('string').describe('Output only. The size of the stored content in bytes.'),
        'createTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Output only. The creation time.'),
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAttachmentsAttachment: t.procedure
    .input(type({ attachment: 'string' }))
    .output(AttachmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAttachmentsAttachment: t.procedure.input(type({ attachment: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiAttachmentsAttachment: t.procedure
    .input(
      type({
        attachment: 'string',
        'updateMask?': 'string',
        'name?': type('string').describe(
          'Identifier. The resource name of the attachment.\n Format: attachments/{attachment}',
        ),
        'creator?': type('string').describe(
          'Output only. The user who uploaded the attachment, which may differ from the creator of the linked memo.\n Format: users/{user}',
        ),
        filename: type('string').describe('Required. The filename of the attachment.'),
        type: type('string').describe(
          'Required. The MIME type of the attachment. If empty on create, the service detects it from the filename and\n content.',
        ),
        'content?': type('string').describe('Input only. The content of the attachment.'),
        'externalLink?': type('string').describe(
          'Optional. The external link of the attachment. Set only for externally stored attachments; ignored on create.',
        ),
        'motionMedia?': MotionMediaSchema.describe(
          'Optional. Motion photo metadata. Clients may only supply Apple Live Photo metadata; the service detects Android\n motion photos in JPEG content.',
        ),
        'mediaMetadata?': MediaMetadataSchema.describe(
          'Optional. Normalized media metadata supplied by the client at creation time. Immutable after creation.',
        ),
        'memo?': type('string').describe(
          'Optional. The memo the attachment is linked to. On create, the caller must be able to manage the memo.\n Format: memos/{memo}',
        ),
        'size?': type('string').describe('Output only. The size of the stored content in bytes.'),
        'createTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Output only. The creation time.'),
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAttachmentsBatchDelete: t.procedure
    .input(BatchDeleteAttachmentsRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAttachmentsUpload: t.procedure
    .input(UploadAttachmentRequestSchema)
    .output(UploadAttachmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAuthMe: t.procedure.output(GetCurrentUserResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAuthRefresh: t.procedure
    .input(RefreshTokenRequestSchema)
    .output(RefreshTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthSignin: t.procedure
    .input(SignInRequestSchema)
    .output(SignInResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAuthSignout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiIdentityProviders: t.procedure.output(ListIdentityProvidersResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiIdentityProviders: t.procedure
    .input(
      type({
        'identityProviderId?': 'string',
        'name?': type('string').describe(
          'Identifier. The resource name of the identity provider.\n Format: identity-providers/{idp}',
        ),
        type: type("'TYPE_UNSPECIFIED' | 'OAUTH2'").describe(
          'Required. The type of the identity provider.',
        ),
        title: type('string').describe('Required. The display title of the identity provider.'),
        'identifierFilter?': type('string').describe(
          'Optional. A regular expression the user identifier must match to sign in. Empty allows every identifier.',
        ),
        config: IdentityProviderConfigSchema.describe(
          'Required. The type-specific configuration of the identity provider.',
        ),
      }),
    )
    .output(IdentityProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIdentityProvidersIdentityProvider: t.procedure
    .input(type({ 'identity-provider': 'string' }))
    .output(IdentityProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiIdentityProvidersIdentityProvider: t.procedure
    .input(type({ 'identity-provider': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiIdentityProvidersIdentityProvider: t.procedure
    .input(
      type({
        'identity-provider': 'string',
        'updateMask?': 'string',
        'name?': type('string').describe(
          'Identifier. The resource name of the identity provider.\n Format: identity-providers/{idp}',
        ),
        type: type("'TYPE_UNSPECIFIED' | 'OAUTH2'").describe(
          'Required. The type of the identity provider.',
        ),
        title: type('string').describe('Required. The display title of the identity provider.'),
        'identifierFilter?': type('string').describe(
          'Optional. A regular expression the user identifier must match to sign in. Empty allows every identifier.',
        ),
        config: IdentityProviderConfigSchema.describe(
          'Required. The type-specific configuration of the identity provider.',
        ),
      }),
    )
    .output(IdentityProviderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInstanceConfiguration: t.procedure.output(ConfigurationStatusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiInstanceProfile: t.procedure.output(InstanceProfileSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiInstanceSettingsNotificationTestEmail: t.procedure
    .input(TestInstanceEmailSettingRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInstanceSettingsBatchGet: t.procedure
    .input(BatchGetInstanceSettingsRequestSchema)
    .output(BatchGetInstanceSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInstanceStats: t.procedure.output(InstanceStatsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiInstanceInstance: t.procedure
    .input(type({ instance: 'string' }))
    .output(InstanceSettingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiInstanceInstance: t.procedure
    .input(
      type({
        instance: 'string',
        'updateMask?': 'string',
        'name?': type('string').describe(
          'Identifier. The resource name of the instance setting. {setting} is a Key value, such as GENERAL.\n Format: instance/settings/{setting}',
        ),
        'generalSetting?': InstanceSettingGeneralSettingSchema.describe(
          'The value of the GENERAL setting.',
        ),
        'storageSetting?': InstanceSettingStorageSettingSchema.describe(
          'The value of the STORAGE setting.',
        ),
        'tagsSetting?': InstanceSettingTagsSettingSchema.describe('The value of the TAGS setting.'),
        'notificationSetting?': InstanceSettingNotificationSettingSchema.describe(
          'The value of the NOTIFICATION setting.',
        ),
        'aiSetting?': InstanceSettingAISettingSchema.describe('The value of the AI setting.'),
        'accessSetting?': InstanceSettingAccessSettingSchema.describe(
          'The value of the ACCESS setting.',
        ),
        'usageLimitsSetting?': InstanceSettingUsageLimitsSettingSchema.describe(
          'The value of the USAGE_LIMITS setting.',
        ),
      }),
    )
    .output(InstanceSettingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMemos: t.procedure
    .input(
      type({
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageToken?': 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'showDeleted?': 'boolean',
        'state?': "'STATE_UNSPECIFIED' | 'NORMAL' | 'ARCHIVED'",
      }),
    )
    .output(ListMemosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMemos: t.procedure
    .input(
      type({
        'memoId?': 'string',
        'name?': type('string').describe(
          'Identifier. The resource name of the memo, where memo is the\n user-defined UID.\n Format: memos/{memo}',
        ),
        'creator?': type('string').describe(
          'Output only. The resource name of the creator.\n Format: users/{user}',
        ),
        'space?': type('string').describe(
          'Optional. The space in which the memo is placed. Every memo, including a\n comment, owns its placement independently.\n Format: spaces/{space}',
        ),
        content: type('string').describe(
          "Required. The content of the memo in Markdown. Must not exceed the\n instance's content length limit.",
        ),
        'location?': LocationSchema.describe('Optional. The location of the memo.'),
        visibility: type(
          "'VISIBILITY_UNSPECIFIED' | 'PRIVATE' | 'PROTECTED' | 'PUBLIC' | 'SPACE'",
        ).describe(
          'Required. The visibility of the memo. Defaults to PRIVATE on creation when\n unspecified. SPACE requires the memo to be placed in a space.',
        ),
        state: type("'STATE_UNSPECIFIED' | 'NORMAL' | 'ARCHIVED'").describe(
          'Required. The state of the memo. New memos are always NORMAL; change it\n with UpdateMemo.',
        ),
        'pinned?': type('boolean').describe(
          'Optional. Whether the memo is pinned. Ignored on creation; change it with\n UpdateMemo.',
        ),
        'attachments?': type(AttachmentSchema)
          .array()
          .describe('Optional. The attachments of the memo. Setting it replaces the full set.'),
        'relations?': type(MemoRelationSchema)
          .array()
          .describe('Optional. The relations of the memo in both directions.'),
        'reactions?': type(ReactionSchema)
          .array()
          .describe('Output only. The reactions to the memo.'),
        'parent?': type('string').describe(
          'Optional. Immutable. The memo this memo comments on. Set it on creation\n to create a comment; unset for a top-level memo. Its identity is returned\n even when the caller cannot read the parent, and grants no read access.\n Format: memos/{memo}',
        ),
        'tags?': type('string[]').describe('Output only. The tags extracted from the content.'),
        'property?': MemoPropertySchema.describe(
          'Output only. The properties computed from the content.',
        ),
        'snippet?': type('string').describe('Output only. A plain-text snippet of the content.'),
        'createTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Optional. The creation time. Defaults to the current time when unset on\n creation.',
        ),
        'updateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Optional. The last update time. Defaults to the current time when unset on\n creation.',
        ),
        'commentCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Output only. The number of comments directly on this memo that the caller\n can read.',
        ),
      }),
    )
    .output(MemoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMemosLinkMetadata: t.procedure
    .input(type({ 'url?': 'string' }))
    .output(LinkMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMemosLinkMetadataBatchGet: t.procedure
    .input(BatchGetLinkMetadataRequestSchema)
    .output(BatchGetLinkMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMemosMemo: t.procedure
    .input(type({ memo: 'string' }))
    .output(MemoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMemosMemo: t.procedure
    .input(type({ memo: 'string', 'force?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiMemosMemo: t.procedure
    .input(
      type({
        memo: 'string',
        'updateMask?': 'string',
        'name?': type('string').describe(
          'Identifier. The resource name of the memo, where memo is the\n user-defined UID.\n Format: memos/{memo}',
        ),
        'creator?': type('string').describe(
          'Output only. The resource name of the creator.\n Format: users/{user}',
        ),
        'space?': type('string').describe(
          'Optional. The space in which the memo is placed. Every memo, including a\n comment, owns its placement independently.\n Format: spaces/{space}',
        ),
        content: type('string').describe(
          "Required. The content of the memo in Markdown. Must not exceed the\n instance's content length limit.",
        ),
        'location?': LocationSchema.describe('Optional. The location of the memo.'),
        visibility: type(
          "'VISIBILITY_UNSPECIFIED' | 'PRIVATE' | 'PROTECTED' | 'PUBLIC' | 'SPACE'",
        ).describe(
          'Required. The visibility of the memo. Defaults to PRIVATE on creation when\n unspecified. SPACE requires the memo to be placed in a space.',
        ),
        state: type("'STATE_UNSPECIFIED' | 'NORMAL' | 'ARCHIVED'").describe(
          'Required. The state of the memo. New memos are always NORMAL; change it\n with UpdateMemo.',
        ),
        'pinned?': type('boolean').describe(
          'Optional. Whether the memo is pinned. Ignored on creation; change it with\n UpdateMemo.',
        ),
        'attachments?': type(AttachmentSchema)
          .array()
          .describe('Optional. The attachments of the memo. Setting it replaces the full set.'),
        'relations?': type(MemoRelationSchema)
          .array()
          .describe('Optional. The relations of the memo in both directions.'),
        'reactions?': type(ReactionSchema)
          .array()
          .describe('Output only. The reactions to the memo.'),
        'parent?': type('string').describe(
          'Optional. Immutable. The memo this memo comments on. Set it on creation\n to create a comment; unset for a top-level memo. Its identity is returned\n even when the caller cannot read the parent, and grants no read access.\n Format: memos/{memo}',
        ),
        'tags?': type('string[]').describe('Output only. The tags extracted from the content.'),
        'property?': MemoPropertySchema.describe(
          'Output only. The properties computed from the content.',
        ),
        'snippet?': type('string').describe('Output only. A plain-text snippet of the content.'),
        'createTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Optional. The creation time. Defaults to the current time when unset on\n creation.',
        ),
        'updateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Optional. The last update time. Defaults to the current time when unset on\n creation.',
        ),
        'commentCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Output only. The number of comments directly on this memo that the caller\n can read.',
        ),
      }),
    )
    .output(MemoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMemosMemoAttachments: t.procedure
    .input(
      type({
        memo: 'string',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageToken?': 'string',
      }),
    )
    .output(ListMemoAttachmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiMemosMemoAttachments: t.procedure
    .input(
      type({
        memo: 'string',
        name: type('string').describe(
          'Required. The resource name of the memo.\n Format: memos/{memo}',
        ),
        attachments: type(AttachmentSchema)
          .array()
          .describe('Required. The complete set of attachments for the memo.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMemosMemoReactions: t.procedure
    .input(
      type({
        memo: 'string',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageToken?': 'string',
      }),
    )
    .output(ListMemoReactionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMemosMemoReactions: t.procedure
    .input(
      type({
        memo: 'string',
        parent: type('string').describe(
          'Required. The resource name of the memo.\n Format: memos/{memo}',
        ),
        reaction: ReactionSchema.describe(
          'Required. The reaction to upsert. Only reaction_type is used.',
        ),
      }),
    )
    .output(ReactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMemosMemoReactionsReaction: t.procedure
    .input(type({ memo: 'string', reaction: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMemosMemoRelations: t.procedure
    .input(
      type({
        memo: 'string',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageToken?': 'string',
      }),
    )
    .output(ListMemoRelationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiMemosMemoRelations: t.procedure
    .input(
      type({
        memo: 'string',
        name: type('string').describe(
          'Required. The resource name of the memo.\n Format: memos/{memo}',
        ),
        relations: type(MemoRelationSchema)
          .array()
          .describe('Required. The complete set of relations for the memo.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMemosMemoShares: t.procedure
    .input(type({ memo: 'string' }))
    .output(ListMemoSharesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMemosMemoShares: t.procedure
    .input(
      type({
        memo: 'string',
        'name?': type('string').describe(
          'Identifier. The resource name of the share. The {share} segment is the\n opaque token used in the share URL.\n Format: memos/{memo}/shares/{share}',
        ),
        'createTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Output only. The creation time.'),
        'expireTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Optional. The time after which the share link stops working. Must be in\n the future when set. If unset, the link never expires.',
        ),
      }),
    )
    .output(MemoShareSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMemosMemoSharesShare: t.procedure
    .input(type({ memo: 'string', share: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMemosSemanticSearch: t.procedure
    .input(
      type({
        'query?': 'string',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageToken?': 'string',
        'filter?': 'string',
        'state?': "'STATE_UNSPECIFIED' | 'NORMAL' | 'ARCHIVED'",
      }),
    )
    .output(SemanticSearchMemosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSharesShareTokenMemo: t.procedure
    .input(type({ shareToken: 'string' }))
    .output(MemoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSpaces: t.procedure
    .input(
      type({
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageToken?': 'string',
      }),
    )
    .output(ListSpacesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSpaces: t.procedure
    .input(
      type({
        'spaceId?': 'string',
        'name?': type('string').describe(
          'Identifier. The resource name of the space.\n Format: spaces/{space}',
        ),
        title: type('string').describe('Required. The human-readable title.'),
        'description?': type('string').describe('Optional. A description of the space.'),
        'icon?': SpaceIconSchema.describe(
          'Optional. The display icon. Omit it when updating with the "icon" mask to\n reset to the default space mark.',
        ),
        'currentUserRole?': type("'ROLE_UNSPECIFIED' | 'ADMIN' | 'USER'").describe(
          "Output only. The authenticated user's membership role in this space.\n ROLE_UNSPECIFIED when this space is exposed as metadata only.",
        ),
        'memberCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Output only. The number of accepted members in this space. Pending\n invitations are excluded. Zero when this space is exposed as metadata only.',
        ),
      }),
    )
    .output(SpaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSpacesSpace: t.procedure
    .input(type({ space: 'string' }))
    .output(SpaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSpacesSpace: t.procedure.input(type({ space: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiSpacesSpace: t.procedure
    .input(
      type({
        space: 'string',
        'updateMask?': 'string',
        'name?': type('string').describe(
          'Identifier. The resource name of the space.\n Format: spaces/{space}',
        ),
        title: type('string').describe('Required. The human-readable title.'),
        'description?': type('string').describe('Optional. A description of the space.'),
        'icon?': SpaceIconSchema.describe(
          'Optional. The display icon. Omit it when updating with the "icon" mask to\n reset to the default space mark.',
        ),
        'currentUserRole?': type("'ROLE_UNSPECIFIED' | 'ADMIN' | 'USER'").describe(
          "Output only. The authenticated user's membership role in this space.\n ROLE_UNSPECIFIED when this space is exposed as metadata only.",
        ),
        'memberCount?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Output only. The number of accepted members in this space. Pending\n invitations are excluded. Zero when this space is exposed as metadata only.',
        ),
      }),
    )
    .output(SpaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSpacesSpaceInvitations: t.procedure
    .input(
      type({
        space: 'string',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageToken?': 'string',
      }),
    )
    .output(ListSpaceInvitationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSpacesSpaceInvitations: t.procedure
    .input(
      type({
        space: 'string',
        'name?': type('string').describe(
          "Identifier. The resource name of the invitation. The invitation segment\n is the invitee's username.\n Format: spaces/{space}/invitations/{invitation}",
        ),
        invitee: type('string').describe('Required. The invited user.\n Format: users/{user}'),
        role: type("'ROLE_UNSPECIFIED' | 'ADMIN' | 'USER'").describe(
          'Required. The role the user receives after accepting the invitation.',
        ),
      }),
    )
    .output(SpaceInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSpacesSpaceInvitationsInvitation: t.procedure
    .input(type({ space: 'string', invitation: 'string' }))
    .output(SpaceInvitationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSpacesSpaceInvitationsInvitation: t.procedure
    .input(type({ space: 'string', invitation: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSpacesSpaceInvitationsInvitationAccept: t.procedure
    .input(
      type({
        space: 'string',
        invitation: 'string',
        name: type('string').describe(
          'Required. The resource name of the invitation.\n Format: spaces/{space}/invitations/{invitation}',
        ),
      }),
    )
    .output(SpaceMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSpacesSpaceInvitationsInvitationDecline: t.procedure
    .input(
      type({
        space: 'string',
        invitation: 'string',
        name: type('string').describe(
          'Required. The resource name of the invitation.\n Format: spaces/{space}/invitations/{invitation}',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSpacesSpaceMembers: t.procedure
    .input(
      type({
        space: 'string',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageToken?': 'string',
      }),
    )
    .output(ListSpaceMembersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSpacesSpaceMembersMember: t.procedure
    .input(type({ space: 'string', member: 'string' }))
    .output(SpaceMemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSpacesSpaceMembersMember: t.procedure
    .input(type({ space: 'string', member: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiSpacesSpaceMembersMember: t.procedure
    .input(
      type({
        space: 'string',
        member: 'string',
        'updateMask?': 'string',
        'name?': type('string').describe(
          "Identifier. The resource name of the membership. The member segment is\n the member's username.\n Format: spaces/{space}/members/{member}",
        ),
        user: type('string').describe('Required. The member user.\n Format: users/{user}'),
        role: type("'ROLE_UNSPECIFIED' | 'ADMIN' | 'USER'").describe(
          "Required. The member's role within this space.",
        ),
      }),
    )
    .output(SpaceMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsers: t.procedure
    .input(
      type({
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageToken?': 'string',
        'filter?': 'string',
        'showDeleted?': 'boolean',
      }),
    )
    .output(ListUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsers: t.procedure
    .input(
      type({
        'userId?': 'string',
        'validateOnly?': 'boolean',
        'requestId?': 'string',
        'name?': type('string').describe(
          'Identifier. The resource name of the user. {user} is the username.\n Format: users/{user}',
        ),
        username: type('string').describe('Required. The unique username, used to sign in.'),
        'displayName?': type('string').describe('Optional. The display name of the user.'),
        'email?': type('string').describe(
          'Optional. The email address of the user. Stored trimmed and lowercased;\n empty means no address. An address belongs to at most one user on the\n instance, so writes that would reuse one fail with ALREADY_EXISTS.\n Returned only to the user and to admins.',
        ),
        'avatarUrl?': type('string').describe(
          'Optional. The avatar URL of the user. An avatar set as a data URI (PNG,\n JPEG, GIF or WebP, at most 2 MiB) is returned as a file server URL.',
        ),
        'description?': type('string').describe('Optional. The description of the user.'),
        'password?': type('string').describe(
          'Input only. The password of the user. Never returned.',
        ),
        role: type("'ROLE_UNSPECIFIED' | 'ADMIN' | 'USER'").describe(
          'Required. The role of the user. Only admins can change it.',
        ),
        state: type("'STATE_UNSPECIFIED' | 'NORMAL' | 'ARCHIVED'").describe(
          'Required. The state of the user. Only admins can change it.',
        ),
        'createTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Output only. The creation timestamp.'),
        'updateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Output only. The last update timestamp.'),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUser: t.procedure
    .input(type({ user: 'string', 'readMask?': 'string' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersUser: t.procedure
    .input(type({ user: 'string', 'force?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUsersUser: t.procedure
    .input(
      type({
        user: 'string',
        'updateMask?': 'string',
        'allowMissing?': 'boolean',
        'name?': type('string').describe(
          'Identifier. The resource name of the user. {user} is the username.\n Format: users/{user}',
        ),
        username: type('string').describe('Required. The unique username, used to sign in.'),
        'displayName?': type('string').describe('Optional. The display name of the user.'),
        'email?': type('string').describe(
          'Optional. The email address of the user. Stored trimmed and lowercased;\n empty means no address. An address belongs to at most one user on the\n instance, so writes that would reuse one fail with ALREADY_EXISTS.\n Returned only to the user and to admins.',
        ),
        'avatarUrl?': type('string').describe(
          'Optional. The avatar URL of the user. An avatar set as a data URI (PNG,\n JPEG, GIF or WebP, at most 2 MiB) is returned as a file server URL.',
        ),
        'description?': type('string').describe('Optional. The description of the user.'),
        'password?': type('string').describe(
          'Input only. The password of the user. Never returned.',
        ),
        role: type("'ROLE_UNSPECIFIED' | 'ADMIN' | 'USER'").describe(
          'Required. The role of the user. Only admins can change it.',
        ),
        state: type("'STATE_UNSPECIFIED' | 'NORMAL' | 'ARCHIVED'").describe(
          'Required. The state of the user. Only admins can change it.',
        ),
        'createTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Output only. The creation timestamp.'),
        'updateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Output only. The last update timestamp.'),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserLinkedIdentities: t.procedure
    .input(type({ user: 'string' }))
    .output(ListLinkedIdentitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersUserLinkedIdentities: t.procedure
    .input(
      type({
        user: 'string',
        parent: type('string').describe(
          'Required. The user who owns the linked identity. Must be the caller.\n Format: users/{user}',
        ),
        identityProvider: type('string').describe(
          'Required. The identity provider to link.\n Format: identity-providers/{idp}',
        ),
        code: type('string').describe(
          'Required. The authorization code from the identity provider.',
        ),
        redirectUri: type('string').describe(
          "Required. The redirect URI used in the OAuth flow.\n When the instance URL is configured, it must be that URL's `/auth/callback`.",
        ),
        'codeVerifier?': type('string').describe(
          'Optional. The PKCE code verifier used in the OAuth flow.',
        ),
      }),
    )
    .output(LinkedIdentitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserLinkedIdentitiesLinkedIdentity: t.procedure
    .input(type({ user: 'string', linkedIdentity: 'string' }))
    .output(LinkedIdentitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersUserLinkedIdentitiesLinkedIdentity: t.procedure
    .input(type({ user: 'string', linkedIdentity: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserNotifications: t.procedure
    .input(
      type({
        user: 'string',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageToken?': 'string',
        'filter?': 'string',
      }),
    )
    .output(ListUserNotificationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersUserNotificationsNotification: t.procedure
    .input(type({ user: 'string', notification: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUsersUserNotificationsNotification: t.procedure
    .input(
      type({
        user: 'string',
        notification: 'string',
        'updateMask?': 'string',
        'name?': type('string').describe(
          'Identifier. The resource name of the notification.\n Format: users/{user}/notifications/{notification}',
        ),
        'sender?': type('string').describe(
          'Output only. The user who caused the notification.\n Format: users/{user}',
        ),
        'senderUser?': UserSchema.describe('Output only. The sender user details.'),
        'type?': type(
          "'TYPE_UNSPECIFIED' | 'MEMO_COMMENT' | 'MEMO_MENTION' | 'SPACE_INVITATION'",
        ).describe('Output only. The type of the notification.'),
        'memoComment?': UserNotificationMemoCommentPayloadSchema.describe(
          'Output only. Details of a MEMO_COMMENT notification.',
        ),
        'memoMention?': UserNotificationMemoMentionPayloadSchema.describe(
          'Output only. Details of a MEMO_MENTION notification.',
        ),
        'spaceInvitation?': UserNotificationSpaceInvitationPayloadSchema.describe(
          'Output only. Details of a SPACE_INVITATION notification.',
        ),
        'status?': type("'STATUS_UNSPECIFIED' | 'UNREAD' | 'ARCHIVED'").describe(
          'Optional. The status of the notification.',
        ),
        'createTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Output only. The creation timestamp.'),
      }),
    )
    .output(UserNotificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserPersonalAccessTokens: t.procedure
    .input(
      type({
        user: 'string',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageToken?': 'string',
      }),
    )
    .output(ListPersonalAccessTokensResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersUserPersonalAccessTokens: t.procedure
    .input(
      type({
        user: 'string',
        parent: type('string').describe(
          'Required. The user who owns the token. Must be the caller.\n Format: users/{user}',
        ),
        'description?': type('string').describe('Optional. The description of the token.'),
        'expiresInDays?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Optional. The lifetime of the token in days. 0 means the token never\n expires.',
        ),
      }),
    )
    .output(CreatePersonalAccessTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersUserPersonalAccessTokensPersonalAccessToken: t.procedure
    .input(type({ user: 'string', personalAccessToken: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserSettings: t.procedure
    .input(
      type({
        user: 'string',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageToken?': 'string',
      }),
    )
    .output(ListUserSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserSettingsSetting: t.procedure
    .input(type({ user: 'string', setting: 'string' }))
    .output(UserSettingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUsersUserSettingsSetting: t.procedure
    .input(
      type({
        user: 'string',
        setting: 'string',
        'updateMask?': 'string',
        'name?': type('string').describe(
          'Identifier. The resource name of the user setting. {setting} is the\n setting key, such as GENERAL.\n Format: users/{user}/settings/{setting}',
        ),
        'generalSetting?': UserSettingGeneralSettingSchema.describe(
          'The value of the GENERAL setting.',
        ),
        'webhooksSetting?': UserSettingWebhooksSettingSchema.describe(
          'The value of the WEBHOOKS setting.',
        ),
        'tagsSetting?': UserSettingTagsSettingSchema.describe('The value of the TAGS setting.'),
        'editorSetting?': UserSettingEditorSettingSchema.describe(
          'The value of the EDITOR setting.',
        ),
      }),
    )
    .output(UserSettingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserSpaceInvitations: t.procedure
    .input(
      type({
        user: 'string',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageToken?': 'string',
      }),
    )
    .output(ListUserSpaceInvitationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserStats: t.procedure
    .input(
      type({
        user: 'string',
        'filter?': 'string',
        'state?': "'STATE_UNSPECIFIED' | 'NORMAL' | 'ARCHIVED'",
      }),
    )
    .output(ListUserStatsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserUsage: t.procedure
    .input(type({ user: 'string' }))
    .output(UserUsageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserViews: t.procedure
    .input(type({ user: 'string' }))
    .output(ListMemoViewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersUserViews: t.procedure
    .input(
      type({
        user: 'string',
        'validateOnly?': 'boolean',
        'name?': type('string').describe(
          'Identifier. The resource name of the memo view.\n Format: users/{user}/views/{view}',
        ),
        title: type('string').describe('Required. The title of the memo view.'),
        filter: type('string').describe(
          'Required. The CEL filter expression for the memo view, using the same\n grammar as the ListMemos `filter` argument. Reuse it by passing this value\n to ListMemos.',
        ),
        'icon?': MemoViewIconSchema.describe(
          'Optional. Display icon. Omit when updating with the "icon" mask to reset to\n the default view icon.',
        ),
      }),
    )
    .output(MemoViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserViewsView: t.procedure
    .input(type({ user: 'string', view: 'string' }))
    .output(MemoViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersUserViewsView: t.procedure
    .input(type({ user: 'string', view: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUsersUserViewsView: t.procedure
    .input(
      type({
        user: 'string',
        view: 'string',
        'updateMask?': 'string',
        'name?': type('string').describe(
          'Identifier. The resource name of the memo view.\n Format: users/{user}/views/{view}',
        ),
        title: type('string').describe('Required. The title of the memo view.'),
        filter: type('string').describe(
          'Required. The CEL filter expression for the memo view, using the same\n grammar as the ListMemos `filter` argument. Reuse it by passing this value\n to ListMemos.',
        ),
        'icon?': MemoViewIconSchema.describe(
          'Optional. Display icon. Omit when updating with the "icon" mask to reset to\n the default view icon.',
        ),
      }),
    )
    .output(MemoViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersUserViewsReorder: t.procedure
    .input(
      type({
        user: 'string',
        parent: type('string').describe(
          'Required. The user whose memo views are reordered.\n Format: users/{user}',
        ),
        names: type('string[]').describe(
          "Required. The resource names of all the user's memo views, in the new\n order. The service rejects a list that omits a memo view, repeats one, or\n names one the user does not have.\n Format: users/{user}/views/{view}",
        ),
      }),
    )
    .output(ReorderMemoViewsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserWebhooks: t.procedure
    .input(type({ user: 'string' }))
    .output(ListUserWebhooksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersUserWebhooks: t.procedure
    .input(
      type({
        user: 'string',
        'name?': type('string').describe(
          'Identifier. The resource name of the webhook.\n Format: users/{user}/webhooks/{webhook}',
        ),
        'displayName?': type('string').describe('A human-readable name for the webhook.'),
        'url?': type('string').describe(
          'The URL the webhook request is sent to. Required on create.',
        ),
        'signingSecret?': type('string').describe(
          'Input only. The secret used to HMAC-SHA256 sign the webhook request body.\n Never returned; use GetUserWebhookSigningSecret to read it.',
        ),
        'signingSecretSet?': type('boolean').describe(
          'Output only. Whether a signing secret is configured for this webhook.',
        ),
        'createTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Output only. The creation timestamp. Currently never set.'),
        'updateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Output only. The last update timestamp. Currently never set.'),
      }),
    )
    .output(UserWebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUsersUserWebhooksWebhook: t.procedure
    .input(type({ user: 'string', webhook: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiUsersUserWebhooksWebhook: t.procedure
    .input(
      type({
        user: 'string',
        webhook: 'string',
        'updateMask?': 'string',
        'name?': type('string').describe(
          'Identifier. The resource name of the webhook.\n Format: users/{user}/webhooks/{webhook}',
        ),
        'displayName?': type('string').describe('A human-readable name for the webhook.'),
        'url?': type('string').describe(
          'The URL the webhook request is sent to. Required on create.',
        ),
        'signingSecret?': type('string').describe(
          'Input only. The secret used to HMAC-SHA256 sign the webhook request body.\n Never returned; use GetUserWebhookSigningSecret to read it.',
        ),
        'signingSecretSet?': type('boolean').describe(
          'Output only. Whether a signing secret is configured for this webhook.',
        ),
        'createTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Output only. The creation timestamp. Currently never set.'),
        'updateTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Output only. The last update timestamp. Currently never set.'),
      }),
    )
    .output(UserWebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserWebhooksWebhookGetSigningSecret: t.procedure
    .input(type({ user: 'string', webhook: 'string' }))
    .output(GetUserWebhookSigningSecretResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersUserGetStats: t.procedure
    .input(type({ user: 'string', 'filter?': 'string' }))
    .output(UserStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersUserImportMemos: t.procedure
    .input(
      type({
        user: 'string',
        name: type('string').describe(
          'Required. The user who receives the memos. Must be the caller.\n Format: users/{user}',
        ),
        'spec?': ImportMemosSpecSchema.describe(
          'Starts a new upload. The same call may also carry data and finish_write.',
        ),
        'uploadId?': type('string').describe(
          'Continues the upload identified by a previous response.',
        ),
        writeOffset: type('string').describe(
          'Required. Zero-based byte offset at which data is written. Must equal the\n committed size, except when retrying the most recently accepted chunk\n with identical bytes and offset, which is accepted without writing again.',
        ),
        'data?': type('string').describe(
          'Optional. Archive bytes, at most max_chunk_size long. With no data and\n finish_write false, the call reports progress without writing, and\n write_offset is ignored.',
        ),
        'finishWrite?': type('boolean').describe(
          'Optional. Finish the upload after writing data. The committed size must\n then equal total_size. The archive is validated and, unless\n validate_only is set, imported. Any later call for an imported upload\n returns the same report.',
        ),
        'conflictPolicy?': type(
          "'CONFLICT_POLICY_UNSPECIFIED' | 'SKIP' | 'REPLACE' | 'DUPLICATE'",
        ).describe('Optional. Read on the finishing call that imports. Unspecified means SKIP.'),
        'validateOnly?': type('boolean').describe(
          'Optional. On a finishing call, validate the archive and return the plan\n without importing. The upload stays staged so a later finishing call can\n import it.',
        ),
      }),
    )
    .output(ImportMemosResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUsersBatchGet: t.procedure
    .input(BatchGetUsersRequestSchema)
    .output(BatchGetUsersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
