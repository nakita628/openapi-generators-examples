import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AddChatGroupAdminsRequestSchema,
  AddChatGroupMembersRequestSchema,
  AddChatModeratorRequestSchema,
  AddConversationKeysRequestSchema,
  AddListsMemberRequestSchema,
  AddMediaToLibraryRequestSchema,
  AddPostToAmplifyProgramsRequestSchema,
  AddUserPublicKeyRequestSchema,
  AnalyticsIdSchema,
  AppendMediaUploadRequestSchema,
  ApproveChatGroupAdminRequestRequestSchema,
  ArchiveChatConversationRequestSchema,
  ArticleCreateDraftRequestSchema,
  ChatMediaUploadAppendRequestSchema,
  ChatMediaUploadFinalizeRequestSchema,
  ChatMediaUploadInitializeRequestSchema,
  CommunityIdSchema,
  CreateAccountActivitySubscriptionRequestSchema,
  CreateActivitySubscriptionRequestSchema,
  CreateBotRequestSchema,
  CreateBroadcastRequestSchema,
  CreateCallRequestSchema,
  CreateChatConversationRequestSchema,
  CreateChatGroupAdminRequestRequestSchema,
  CreateChatGroupJoinRequestRequestSchema,
  CreateCommunityNotesRequestSchema,
  CreateComplianceJobsRequestSchema,
  CreateDirectMessagesByConversationIdRequestSchema,
  CreateDirectMessagesByParticipantIdRequestSchema,
  CreateDirectMessagesConversationRequestSchema,
  CreateListsRequestSchema,
  CreateMediaMetadataRequestSchema,
  CreateMediaSubtitlesRequestSchema,
  CreatePostDraftRequestSchema,
  CreatePostsRequestSchema,
  CreateScheduledBroadcastRequestSchema,
  CreateSourceRequestSchema,
  CreateUserBroadcastRequestSchema,
  CreateUserSourceRequestSchema,
  CreateUsersBookmarkFolderRequestSchema,
  CreateUsersBookmarkRequestSchema,
  CreateWebhookReplayJobRequestSchema,
  CreateWebhooksRequestSchema,
  DeleteChatConversationLegacyRequestSchema,
  DeleteChatConversationMessageTtlRequestSchema,
  DeleteChatConversationRequestSchema,
  DeleteChatMessagesRequestSchema,
  DeleteConnectionsByUuidsRequestSchema,
  DeleteMediaSubtitlesRequestSchema,
  DisableChatGroupInviteRequestSchema,
  EnableChatGroupInviteRequestSchema,
  EnsureAccountRequestSchema,
  EvaluateCommunityNotesRequestSchema,
  FollowListRequestSchema,
  FollowUserRequestSchema,
  HidePostsReplyRequestSchema,
  InitializeMediaUploadRequestSchema,
  JoinCallRequestSchema,
  LikePostRequestSchema,
  ListIdSchema,
  MarkChatConversationReadRequestSchema,
  MediaIdSchema,
  MediaUploadRequestSchema,
  MuteBroadcastChatUserRequestSchema,
  MuteChatConversationRequestSchema,
  MuteChatUserRequestSchema,
  MuteUserRequestSchema,
  NoteIdSchema,
  PinListRequestSchema,
  PostIdSchema,
  PublicKeyIdSchema,
  RejectChatGroupAdminRequestRequestSchema,
  RejectChatGroupJoinRequestsRequestSchema,
  RemoveChatGroupAdminsRequestSchema,
  RemoveChatGroupMembersRequestSchema,
  RemoveMediaFromLibraryRequestSchema,
  RepostPostRequestSchema,
  RespondToScheduledCallRequestSchema,
  RotateBotTokenRequestSchema,
  ScheduleCallRequestSchema,
  SendBroadcastChatRequestSchema,
  SendChatMessageRequestSchema,
  UnarchiveChatConversationLegacyRequestSchema,
  UnarchiveChatConversationRequestSchema,
  UnmuteChatConversationRequestSchema,
  UpdateActivitySubscriptionRequestSchema,
  UpdateBotRequestSchema,
  UpdateBroadcastRequestSchema,
  UpdateBroadcastStateRequestSchema,
  UpdateChatConversationMessageTtlRequestSchema,
  UpdateChatConversationScreenCaptureRequestSchema,
  UpdateChatGroupAdminSettingsRequestSchema,
  UpdateChatGroupRequestSchema,
  UpdateChatSettingsRequestSchema,
  UpdateListsRequestSchema,
  UpdateMediaInLibraryRequestSchema,
  UpdateRulesRequestSchema,
  UpdateScheduledBroadcastRequestSchema,
  UpdateScheduledCallRequestSchema,
  UpdateSourceRequestSchema,
  UpdateUserBroadcastStateRequestSchema,
  UpdateUserSourceRequestSchema,
  UserIdSchema,
  UsersIdBlockRequestSchema,
  WebhookConfigIdSchema,
} from '../components'

export const _2Handler = new Hono()
  .get('/2/account', (c) => { throw new Error('Not implemented') })
  .post(
    '/2/account',
    sValidator('json', Schema.toStandardSchemaV1(EnsureAccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/2/account_activity/subscriptions/count', (c) => { throw new Error('Not implemented') })
  .get(
    '/2/account_activity/webhooks/:webhook_id/subscriptions/all',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: WebhookConfigIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/account_activity/webhooks/:webhook_id/subscriptions/all',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: WebhookConfigIdSchema })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateAccountActivitySubscriptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/account_activity/webhooks/:webhook_id/subscriptions/all/list',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webhook_id: WebhookConfigIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/account_activity/webhooks/:webhook_id/subscriptions/:user_id/all',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook_id: WebhookConfigIdSchema, user_id: UserIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/activity/stream',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(5),
              ),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/activity/subscriptions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 16, {
                expected: 'a string of at least 16 characters',
              }),
            ),
          ),
          user_id: Schema.optionalKey(UserIdSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/activity/subscriptions',
    sValidator('json', Schema.toStandardSchemaV1(CreateActivitySubscriptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/activity/subscriptions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))).check(
                Schema.isMinLength(1),
                Schema.isMaxLength(100),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/activity/subscriptions/:subscription_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ subscription_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateActivitySubscriptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/activity/subscriptions/:subscription_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ subscription_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/articles/draft',
    sValidator('json', Schema.toStandardSchemaV1(ArticleCreateDraftRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/articles/:article_id/publish',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ article_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/bots',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/bots', sValidator('json', Schema.toStandardSchemaV1(CreateBotRequestSchema)), (c) => { throw new Error('Not implemented') })
  .put(
    '/2/bots/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateBotRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/bots/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/bots/:id/token',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RotateBotTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/bots/:id/token',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/broadcasts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/))).check(
                  Schema.isMinLength(1),
                  Schema.isMaxLength(100),
                ),
              ),
            ),
          ),
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          'broadcast.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'available_for_replay',
                    'broadcast_id',
                    'chat_option',
                    'created_at_ms',
                    'end_ms',
                    'height',
                    'id',
                    'image_url',
                    'image_url_medium',
                    'image_url_small',
                    'is_high_latency',
                    'language',
                    'live_category_id',
                    'media_key',
                    'scheduled_end_ms',
                    'scheduled_start_ms',
                    'share_url',
                    'source_id',
                    'start_ms',
                    'state',
                    'title',
                    'total_watched',
                    'total_watching',
                    'tweet_id',
                    'twitter_user_id',
                    'updated_at_ms',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Broadcast object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/broadcasts',
    sValidator('json', Schema.toStandardSchemaV1(CreateBroadcastRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/2/broadcasts/categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/2/broadcasts/chat/moderators',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/broadcasts/chat/moderators',
    sValidator('json', Schema.toStandardSchemaV1(AddChatModeratorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/broadcasts/chat/moderators/:user_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.String.check(Schema.isPattern(/^[1-9][0-9]{0,18}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/broadcasts/chat/mutes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          'broadcast_chat_mute.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literal('end_at_ms')).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ).annotate({ description: 'The fields available for a BroadcastChatMute object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literal('user_id')).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/broadcasts/chat/mutes',
    sValidator('json', Schema.toStandardSchemaV1(MuteChatUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/broadcasts/chat/mutes/:user_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.String.check(Schema.isPattern(/^[1-9][0-9]{0,18}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcast_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/broadcasts/scheduled',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          oldest_start_time: Schema.optionalKey(Schema.String),
          newest_start_time: Schema.optionalKey(Schema.String),
          pagination_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/broadcasts/scheduled',
    sValidator('json', Schema.toStandardSchemaV1(CreateScheduledBroadcastRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/broadcasts/scheduled/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/broadcasts/scheduled/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateScheduledBroadcastRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/broadcasts/scheduled/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roll_forward: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/broadcasts/scheduled/:id/live',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/broadcasts/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'broadcast.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'available_for_replay',
                    'broadcast_id',
                    'chat_option',
                    'created_at_ms',
                    'end_ms',
                    'height',
                    'id',
                    'image_url',
                    'image_url_medium',
                    'image_url_small',
                    'is_high_latency',
                    'language',
                    'live_category_id',
                    'media_key',
                    'scheduled_end_ms',
                    'scheduled_start_ms',
                    'share_url',
                    'source_id',
                    'start_ms',
                    'state',
                    'title',
                    'total_watched',
                    'total_watching',
                    'tweet_id',
                    'twitter_user_id',
                    'updated_at_ms',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Broadcast object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/broadcasts/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateBroadcastRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/broadcasts/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/broadcasts/:id/chat',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(200),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(Schema.String),
          'broadcast_chat_message.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'author_name',
                    'author_username',
                    'broadcast_id',
                    'created_at_ms',
                    'id',
                    'relay_source',
                    'relay_user',
                    'reply_to',
                    'text',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a BroadcastChatMessage object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literal('author_id')).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/broadcasts/:id/chat',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SendBroadcastChatRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/broadcasts/:id/chat/mutes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MuteBroadcastChatUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/broadcasts/:id/chat/mutes/:user_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)),
          user_id: Schema.String.check(Schema.isPattern(/^[1-9][0-9]{0,18}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/broadcasts/:id/chat/:message_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)),
          message_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/broadcasts/:id/state',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateBroadcastStateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/calls',
    sValidator('json', Schema.toStandardSchemaV1(CreateCallRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/calls/scheduled',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          'scheduled_call.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'calendar',
                    'call_id',
                    'description',
                    'end_time',
                    'id',
                    'join_url',
                    'occurrence_start_time',
                    'recurrence',
                    'start_time',
                    'status',
                    'time_zone',
                    'title',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a ScheduledCall object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['call_id', 'invitees', 'organizer_id'])).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ),
          ),
          'call.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'conversation_id',
                    'created_at',
                    'id',
                    'join_policy',
                    'join_url',
                    'participant_count',
                    'title',
                    'viewer_may_join',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Call object.' }),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/calls/scheduled',
    sValidator('json', Schema.toStandardSchemaV1(ScheduleCallRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/calls/scheduled/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'scheduled_call.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'calendar',
                    'call_id',
                    'description',
                    'end_time',
                    'id',
                    'join_url',
                    'occurrence_start_time',
                    'recurrence',
                    'start_time',
                    'status',
                    'time_zone',
                    'title',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a ScheduledCall object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['call_id', 'invitees', 'organizer_id'])).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ),
          ),
          'call.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'conversation_id',
                    'created_at',
                    'id',
                    'join_policy',
                    'join_url',
                    'participant_count',
                    'title',
                    'viewer_may_join',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Call object.' }),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/calls/scheduled/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateScheduledCallRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/calls/scheduled/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope: Schema.optionalKey(Schema.Literals(['all', 'this', 'this_and_following'])),
          occurrence_start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          notify_invitees: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/calls/scheduled/:id/rsvp',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RespondToScheduledCallRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/calls/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]{1,64}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'call.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'conversation_id',
                    'created_at',
                    'id',
                    'join_policy',
                    'join_url',
                    'participant_count',
                    'title',
                    'viewer_may_join',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Call object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literal('host_id')).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/calls/:id/join',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]{1,64}$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(JoinCallRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/calls/:id/leave',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]{1,64}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/conversations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(200))),
          pagination_token: Schema.optionalKey(Schema.String),
          unread_only: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          type: Schema.optionalKey(Schema.Literals(['direct', 'group'])),
          is_archived: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          is_muted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          participant_ids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))).check(
                  Schema.isMinLength(1),
                  Schema.isMaxLength(10),
                  Schema.isUnique(),
                ),
              ),
            ),
          ),
          participant_query: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'chat_conversation.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'admin_settings',
                    'created_at',
                    'group_avatar_url',
                    'group_description',
                    'group_description_key_version',
                    'group_name',
                    'id',
                    'invite',
                    'is_archived',
                    'is_muted',
                    'last_read_event_id',
                    'message_ttl_ms',
                    'newest_event_id',
                    'pending_member_ids',
                    'screen_capture_blocking_enabled',
                    'screen_capture_detection_enabled',
                    'type',
                    'unread',
                    'updated_at',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a ChatConversation object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['admin_ids', 'member_ids', 'participant_ids'])).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/group',
    sValidator('json', Schema.toStandardSchemaV1(CreateChatConversationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/chat/conversations/group/initialize', (c) => { throw new Error('Not implemented') })
  .get(
    '/2/chat/conversations/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat_conversation.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'admin_settings',
                    'created_at',
                    'group_avatar_url',
                    'group_description',
                    'group_description_key_version',
                    'group_name',
                    'id',
                    'invite',
                    'is_archived',
                    'is_muted',
                    'last_read_event_id',
                    'message_ttl_ms',
                    'newest_event_id',
                    'pending_member_ids',
                    'screen_capture_blocking_enabled',
                    'screen_capture_detection_enabled',
                    'type',
                    'unread',
                    'updated_at',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a ChatConversation object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['admin_ids', 'member_ids', 'participant_ids'])).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/chat/conversations/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateChatGroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/chat/conversations/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DeleteChatConversationLegacyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/conversations/:id/admin_requests',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pagination_token: Schema.optionalKey(Schema.String),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/admin_requests',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateChatGroupAdminRequestRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/admin_requests/:user_id/approve',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)),
          user_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApproveChatGroupAdminRequestRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/admin_requests/:user_id/reject',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)),
          user_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RejectChatGroupAdminRequestRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/chat/conversations/:id/admin_settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateChatGroupAdminSettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/admins',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AddChatGroupAdminsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/admins/remove',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RemoveChatGroupAdminsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/archive',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ArchiveChatConversationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/chat/conversations/:id/archive',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UnarchiveChatConversationLegacyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/delete',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DeleteChatConversationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/conversations/:id/events',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          pagination_token: Schema.optionalKey(Schema.String),
          'chat_message_event.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'conversation_id',
                    'conversation_key_version',
                    'conversation_token',
                    'created_at',
                    'encoded_event',
                    'id',
                    'is_trusted',
                    'message_event_signature',
                    'previous_id',
                    'sender_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a ChatMessageEvent object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/invite',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EnableChatGroupInviteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/invite/disable',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DisableChatGroupInviteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/conversations/:id/invites/:token',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)),
          token: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]{10}$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat_group_invite.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'conversation_id',
                    'expires_at',
                    'group_avatar_url',
                    'group_name',
                    'invite_url',
                    'join_state',
                    'member_count',
                    'token',
                    'welcome_message',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a ChatGroupInvite object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/join_requests',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateChatGroupJoinRequestRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/join_requests/reject',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^g[0-9]{1,19}$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RejectChatGroupJoinRequestsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/keys',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AddConversationKeysRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AddChatGroupMembersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/members/remove',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RemoveChatGroupMembersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/chat/conversations/:id/message_ttl',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateChatConversationMessageTtlRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/message_ttl/remove',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DeleteChatConversationMessageTtlRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/messages',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SendChatMessageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/messages/delete',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DeleteChatMessagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/mute',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MuteChatConversationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/conversations/:id/pinned_messages',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pagination_token: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
          ),
          'chat_pinned_message.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literal('encoded_event')).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ).annotate({ description: 'The fields available for a ChatPinnedMessage object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/read',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MarkChatConversationReadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/chat/conversations/:id/screen_capture',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateChatConversationScreenCaptureRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/typing',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/unarchive',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UnarchiveChatConversationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/unmute',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UnmuteChatConversationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/unread',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/media/upload/initialize',
    sValidator('json', Schema.toStandardSchemaV1(ChatMediaUploadInitializeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/media/upload/:id/append',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ChatMediaUploadAppendRequestSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            conversation_id: Schema.String.annotate({
              description: 'The XChat conversation the upload belongs to.',
            }),
            media: Schema.Union([Schema.instanceOf(File), Schema.String]).annotate({
              description:
                'The media segment bytes: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
            }),
            media_hash_key: Schema.String.annotate({
              description: 'The media hash key returned by the initialize step.',
            }),
            segment_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(999),
              )
              .annotate({ description: 'The index of this segment in the upload sequence.' }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['conversation_id', 'media', 'media_hash_key', 'segment_index'].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/media/upload/:id/finalize',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ChatMediaUploadFinalizeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/media/:id/:media_hash_key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
          ),
          media_hash_key: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,50}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/message_requests',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_type: Schema.Literals(['you_may_know', 'low_quality']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('you_may_know')),
          ),
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{1,10}$/)),
          ),
          'chat_message_request.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'conversation_id',
                    'conversation_key_events',
                    'encoded_message_create_event',
                    'has_more_events',
                    'message_events',
                    'sender_id',
                    'sender_recently_modified_profile',
                    'social_proof_user_ids',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a ChatMessageRequest object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/message_requests/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19})$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat_message_request_detail.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'conversation_id',
                    'conversation_key_events',
                    'has_more_events',
                    'message_events',
                    'message_request_state',
                    'participant_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({
              description: 'The fields available for a ChatMessageRequestDetail object.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/message_requests/:id/accept',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19})$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/settings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chat_settings.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'allow_dms_from',
                    'always_allow_dms_from_subscribers',
                    'av_settings',
                    'dm_quality_filter',
                    'dm_receipt_settings',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a ChatSettings object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/chat/settings',
    sValidator('json', Schema.toStandardSchemaV1(UpdateChatSettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/communities/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ),
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(10),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          next_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          'community.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'access',
                    'created_at',
                    'description',
                    'id',
                    'join_policy',
                    'member_count',
                    'name',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Community object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/communities/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: CommunityIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'community.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'access',
                    'created_at',
                    'description',
                    'id',
                    'join_policy',
                    'member_count',
                    'name',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Community object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/compliance/jobs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['tweets', 'users']),
          status: Schema.optionalKey(
            Schema.Literals(['created', 'in_progress', 'failed', 'complete']),
          ),
          'compliance_job.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'created_at',
                    'download_expires_at',
                    'download_url',
                    'id',
                    'name',
                    'resumable',
                    'status',
                    'type',
                    'upload_expires_at',
                    'upload_url',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a ComplianceJob object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/compliance/jobs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'compliance_job.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'created_at',
                    'download_expires_at',
                    'download_url',
                    'id',
                    'name',
                    'resumable',
                    'status',
                    'type',
                    'upload_expires_at',
                    'upload_url',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a ComplianceJob object.' }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateComplianceJobsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/compliance/jobs/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'compliance_job.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'created_at',
                    'download_expires_at',
                    'download_url',
                    'id',
                    'name',
                    'resumable',
                    'status',
                    'type',
                    'upload_expires_at',
                    'upload_url',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a ComplianceJob object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/compliance/jobs/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'compliance_job.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'created_at',
                    'download_expires_at',
                    'download_url',
                    'id',
                    'name',
                    'resumable',
                    'status',
                    'type',
                    'upload_expires_at',
                    'upload_url',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a ComplianceJob object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/compliance/jobs/:id/download',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          'compliance_job.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'created_at',
                    'download_expires_at',
                    'download_url',
                    'id',
                    'name',
                    'resumable',
                    'status',
                    'type',
                    'upload_expires_at',
                    'upload_url',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a ComplianceJob object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/compliance/jobs/:id/upload',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          'compliance_job.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'created_at',
                    'download_expires_at',
                    'download_url',
                    'id',
                    'name',
                    'resumable',
                    'status',
                    'type',
                    'upload_expires_at',
                    'upload_url',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a ComplianceJob object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/connections',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literals(['active', 'inactive', 'all']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('active')),
          ),
          endpoints: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'filtered_stream',
                    'sample_stream',
                    'sample10_stream',
                    'firehose_stream',
                    'tweets_compliance_stream',
                    'users_compliance_stream',
                    'tweet_label_stream',
                    'firehose_stream_lang_en',
                    'firehose_stream_lang_ja',
                    'firehose_stream_lang_ko',
                    'firehose_stream_lang_pt',
                    'likes_firehose_stream',
                    'likes_sample10_stream',
                    'likes_compliance_stream',
                  ]),
                ).check(Schema.isUnique()),
              ),
            ),
          ),
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          pagination_token: Schema.optionalKey(Schema.String),
          'connection.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'client_ip',
                    'connected_at',
                    'disconnect_reason',
                    'disconnected_at',
                    'endpoint_name',
                    'id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Connection object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/connections',
    sValidator('json', Schema.toStandardSchemaV1(DeleteConnectionsByUuidsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/2/connections/all', (c) => { throw new Error('Not implemented') })
  .delete(
    '/2/connections/:endpoint_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpoint_id: Schema.Literals([
            'filtered_stream',
            'sample_stream',
            'sample10_stream',
            'firehose_stream',
            'tweets_compliance_stream',
            'users_compliance_stream',
            'tweet_label_stream',
            'firehose_stream_lang_en',
            'firehose_stream_lang_ja',
            'firehose_stream_lang_ko',
            'firehose_stream_lang_pt',
            'likes_firehose_stream',
            'likes_sample10_stream',
            'likes_compliance_stream',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/dm_conversations',
    sValidator('json', Schema.toStandardSchemaV1(CreateDirectMessagesConversationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_conversations/media/:dm_id/:media_id/:resource_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dm_id: Schema.String,
          media_id: Schema.String,
          resource_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_conversations/with/:participant_id/dm_events',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ participant_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 16, {
                expected: 'a string of at least 16 characters',
              }),
            ),
          ),
          event_types: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave']),
              ).check(Schema.isMinLength(1), Schema.isUnique()),
            ),
          ).pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin']),
            ),
          ),
          'dm_event.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'attachments',
                    'created_at',
                    'dm_conversation_id',
                    'entities',
                    'event_type',
                    'id',
                    'text',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a DmEvent object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'attachments.media_keys',
                    'attachments.media_keys',
                    'participant_ids',
                    'referenced_posts',
                    'sender_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/dm_conversations/with/:participant_id/messages',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ participant_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateDirectMessagesByParticipantIdRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/dm_conversations/:dm_conversation_id/messages',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ dm_conversation_id: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(CreateDirectMessagesByConversationIdRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_conversations/:id/dm_events',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^([0-9]{1,19}-[0-9]{1,19}|[0-9]{15,19})$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 16, {
                expected: 'a string of at least 16 characters',
              }),
            ),
          ),
          event_types: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave']),
              ).check(Schema.isMinLength(1), Schema.isUnique()),
            ),
          ).pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin']),
            ),
          ),
          'dm_event.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'attachments',
                    'created_at',
                    'dm_conversation_id',
                    'entities',
                    'event_type',
                    'id',
                    'text',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a DmEvent object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'attachments.media_keys',
                    'attachments.media_keys',
                    'participant_ids',
                    'referenced_posts',
                    'sender_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_events',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 16, {
                expected: 'a string of at least 16 characters',
              }),
            ),
          ),
          event_types: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave']),
              ).check(Schema.isMinLength(1), Schema.isUnique()),
            ),
          ).pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin']),
            ),
          ),
          'dm_event.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'attachments',
                    'created_at',
                    'dm_conversation_id',
                    'entities',
                    'event_type',
                    'id',
                    'text',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a DmEvent object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'attachments.media_keys',
                    'attachments.media_keys',
                    'participant_ids',
                    'referenced_posts',
                    'sender_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_events/:event_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ event_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'dm_event.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'attachments',
                    'created_at',
                    'dm_conversation_id',
                    'entities',
                    'event_type',
                    'id',
                    'text',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a DmEvent object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'attachments.media_keys',
                    'attachments.media_keys',
                    'participant_ids',
                    'referenced_posts',
                    'sender_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/dm_events/:event_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ event_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/likes/compliance/stream',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(5),
              ),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/likes/firehose/stream',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(5),
              ),
          ),
          partition: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(20),
            ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'like_with_tweet_author.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'attachments_media_keys',
                    'created_at',
                    'id',
                    'liked_tweet_author_id',
                    'liked_tweet_id',
                    'timestamp_ms',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'attachments.media_keys',
                    'liked_tweet_author_id',
                    'liked_tweet_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'affiliation',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'most_recent_tweet_id',
                    'name',
                    'parody',
                    'pinned_tweet_id',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_dm',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'attachments',
                    'author_id',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_request_suggestions',
                    'note_tweet',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/likes/sample10/stream',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(5),
              ),
          ),
          partition: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2),
            ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'like_with_tweet_author.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'attachments_media_keys',
                    'created_at',
                    'id',
                    'liked_tweet_author_id',
                    'liked_tweet_id',
                    'timestamp_ms',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'attachments.media_keys',
                    'liked_tweet_author_id',
                    'liked_tweet_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'affiliation',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'most_recent_tweet_id',
                    'name',
                    'parody',
                    'pinned_tweet_id',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_dm',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'attachments',
                    'author_id',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_request_suggestions',
                    'note_tweet',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/lists',
    sValidator('json', Schema.toStandardSchemaV1(CreateListsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/lists/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: ListIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'list.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'created_at',
                    'description',
                    'follower_count',
                    'id',
                    'member_count',
                    'name',
                    'private',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a List object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literal('owner_id')).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/lists/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: ListIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateListsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/lists/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: ListIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/lists/:id/followers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: ListIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(Schema.String),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/lists/:id/members',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: ListIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(Schema.String),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/lists/:id/members',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: ListIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(AddListsMemberRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/lists/:id/members/:user_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: ListIdSchema, user_id: UserIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/lists/:id/tweets',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: ListIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_post_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_posts',
                    'username',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Place object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/media',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          media_keys: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.String.check(Schema.isPattern(/^([0-9]+)_([0-9]+)$/))).check(
                Schema.isMinLength(1),
                Schema.isMaxLength(100),
              ),
            ),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/media/amplify/posts',
    sValidator('json', Schema.toStandardSchemaV1(AddPostToAmplifyProgramsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/2/media/amplify/programs', (c) => { throw new Error('Not implemented') })
  .get(
    '/2/media/amplify/programs/:program_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          program_id: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]{1,64}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/media/amplify/programs/:program_id/posts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          program_id: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]{1,64}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/media/analytics',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          media_keys: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.String.check(Schema.isPattern(/^([0-9]+)_([0-9]+)$/))).check(
                Schema.isMinLength(1),
                Schema.isMaxLength(100),
              ),
            ),
          ),
          start_time: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          end_time: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          granularity: Schema.Literals(['hourly', 'daily', 'total']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('daily')),
          ),
          'media_analytics.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'cta_url_clicks',
                    'cta_watch_clicks',
                    'media_key',
                    'play_from_tap',
                    'playback25',
                    'playback50',
                    'playback75',
                    'playback_complete',
                    'playback_start',
                    'timestamp',
                    'timestamped_metrics',
                    'video_views',
                    'watch_time_ms',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a MediaAnalytics object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/media/library',
    sValidator('json', Schema.toStandardSchemaV1(AddMediaToLibraryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/media/library/categories',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lang: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*$/)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/media/library/:media_key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ media_key: Schema.String.check(Schema.isPattern(/^[0-9]+_[0-9]+$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateMediaInLibraryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/media/library/:media_key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ media_key: Schema.String.check(Schema.isPattern(/^[0-9]+_[0-9]+$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RemoveMediaFromLibraryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/media/metadata',
    sValidator('json', Schema.toStandardSchemaV1(CreateMediaMetadataRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/media/subtitles',
    sValidator('json', Schema.toStandardSchemaV1(CreateMediaSubtitlesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/media/subtitles',
    sValidator('json', Schema.toStandardSchemaV1(DeleteMediaSubtitlesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/media/upload',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          media_id: MediaIdSchema,
          command: Schema.optionalKey(Schema.Literal('STATUS')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/media/upload',
    sValidator('json', Schema.toStandardSchemaV1(MediaUploadRequestSchema)),
    sValidator('form', Schema.toStandardSchemaV1(MediaUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/media/upload/initialize',
    sValidator('json', Schema.toStandardSchemaV1(InitializeMediaUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/media/upload/:id/append',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AppendMediaUploadRequestSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            media: Schema.Union([Schema.instanceOf(File), Schema.String]).annotate({
              description:
                'One segment of the file: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
            }),
            segment_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(9999),
              )
              .annotate({ description: "The segment's position in the file, counting from 0." }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['media', 'segment_index'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/media/upload/:id/finalize',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/media/:media_key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ media_key: Schema.String.check(Schema.isPattern(/^([0-9]+)_([0-9]+)$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/news/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          max_age_hours: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(720),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(168))),
          'news.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'category',
                    'cluster_posts_results',
                    'contexts',
                    'contexts',
                    'contexts',
                    'contexts',
                    'disclaimer',
                    'hook',
                    'id',
                    'keywords',
                    'name',
                    'summary',
                    'updated_at',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a News object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/news/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'news.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'category',
                    'cluster_posts_results',
                    'contexts',
                    'contexts',
                    'contexts',
                    'contexts',
                    'disclaimer',
                    'hook',
                    'id',
                    'keywords',
                    'name',
                    'summary',
                    'updated_at',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a News object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/notes',
    sValidator('json', Schema.toStandardSchemaV1(CreateCommunityNotesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/notes/evaluate',
    sValidator('json', Schema.toStandardSchemaV1(EvaluateCommunityNotesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/notes/search/notes_written',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          test_mode: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          pagination_token: Schema.optionalKey(Schema.String),
          'note.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['id', 'info', 'scoring_status', 'status', 'test_result']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Note object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/notes/search/posts_eligible_for_notes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          test_mode: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          pagination_token: Schema.optionalKey(Schema.String),
          post_selection: Schema.optionalKey(Schema.String),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_post_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_posts',
                    'username',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Place object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/notes/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: NoteIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/2/openapi.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/2/posts/drafts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/posts/drafts',
    sValidator('json', Schema.toStandardSchemaV1(CreatePostDraftRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/posts/drafts/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/2/region', (c) => { throw new Error('Not implemented') })
  .get('/2/sources', (c) => { throw new Error('Not implemented') })
  .post(
    '/2/sources',
    sValidator('json', Schema.toStandardSchemaV1(CreateSourceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/sources/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/sources/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateSourceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/sources/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/sources/:id/stream_key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/))).check(
                Schema.isMinLength(1),
                Schema.isMaxLength(100),
              ),
            ),
          ),
          'space.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'created_at',
                    'ended_at',
                    'id',
                    'is_ticketed',
                    'lang',
                    'participant_count',
                    'scheduled_start',
                    'started_at',
                    'state',
                    'subscriber_count',
                    'title',
                    'updated_at',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Space object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'creator_id',
                    'host_ids',
                    'invited_user_ids',
                    'speaker_ids',
                    'topic_ids',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'topic.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['description', 'id', 'name'])).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ).annotate({ description: 'The fields available for a Topic object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/by/creator_ids',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))).check(
                Schema.isMinLength(1),
                Schema.isMaxLength(100),
              ),
            ),
          ),
          'space.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'created_at',
                    'ended_at',
                    'id',
                    'is_ticketed',
                    'lang',
                    'participant_count',
                    'scheduled_start',
                    'started_at',
                    'state',
                    'subscriber_count',
                    'title',
                    'updated_at',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Space object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'creator_id',
                    'host_ids',
                    'invited_user_ids',
                    'speaker_ids',
                    'topic_ids',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'topic.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['description', 'id', 'name'])).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ).annotate({ description: 'The fields available for a Topic object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          state: Schema.Literals(['live', 'scheduled', 'all']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          'space.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'created_at',
                    'ended_at',
                    'id',
                    'is_ticketed',
                    'lang',
                    'participant_count',
                    'scheduled_start',
                    'started_at',
                    'state',
                    'subscriber_count',
                    'title',
                    'updated_at',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Space object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'creator_id',
                    'host_ids',
                    'invited_user_ids',
                    'speaker_ids',
                    'topic_ids',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'topic.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['description', 'id', 'name'])).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ).annotate({ description: 'The fields available for a Topic object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'space.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'created_at',
                    'ended_at',
                    'id',
                    'is_ticketed',
                    'lang',
                    'participant_count',
                    'scheduled_start',
                    'started_at',
                    'state',
                    'subscriber_count',
                    'title',
                    'updated_at',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Space object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'creator_id',
                    'host_ids',
                    'invited_user_ids',
                    'speaker_ids',
                    'topic_ids',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'topic.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['description', 'id', 'name'])).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ).annotate({ description: 'The fields available for a Topic object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/:id/buyers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 16, {
                expected: 'a string of at least 16 characters',
              }),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/:id/tweets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(Schema.String),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_post_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_posts',
                    'username',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Place object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/trends/by/woeid/:woeid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          woeid: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_trends: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          'trend.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['trend_name', 'tweet_count'])).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ).annotate({ description: 'The fields available for a Trend object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/trends/locations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trend_location.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'country',
                    'country_code',
                    'name',
                    'parent_id',
                    'place_type',
                    'woeid',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a TrendLocation object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(PostIdSchema).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_post_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_posts',
                    'username',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Place object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/tweets',
    sValidator('json', Schema.toStandardSchemaV1(CreatePostsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/analytics',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(AnalyticsIdSchema).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
            ),
          ),
          start_time: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          end_time: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          granularity: Schema.Literals(['hourly', 'weekly', 'daily', 'total']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('total')),
          ),
          'analytics.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'app_install_attempts',
                    'app_opens',
                    'bookmarks',
                    'detail_expands',
                    'email_tweet',
                    'engagements',
                    'follows',
                    'hashtag_clicks',
                    'id',
                    'impressions',
                    'likes',
                    'media_views',
                    'permalink_clicks',
                    'quote_tweets',
                    'replies',
                    'retweets',
                    'shares',
                    'timestamp',
                    'timestamped_metrics',
                    'unfollows',
                    'unlikes',
                    'url_clicks',
                    'user_profile_clicks',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Analytics object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/compliance/stream',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(5),
              ),
          ),
          partition: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(4),
            ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/counts/all',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          until_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          next_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          granularity: Schema.Literals(['minute', 'hour', 'day']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('hour')),
          ),
          'search_count.fields': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/counts/recent',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          until_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          next_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          granularity: Schema.Literals(['minute', 'hour', 'day']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('hour')),
          ),
          'search_count.fields': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/firehose/stream',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(5),
              ),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'attachments',
                    'author_id',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_request_suggestions',
                    'note_tweet',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'entities.note.mentions.username',
                    'referenced_tweets.id',
                    'referenced_tweets.id.attachments.media_keys',
                    'referenced_tweets.id.author_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'affiliation',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'most_recent_tweet_id',
                    'name',
                    'parody',
                    'pinned_tweet_id',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_dm',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          partition: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(20),
            ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/firehose/stream/lang/en',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(5),
              ),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'attachments',
                    'author_id',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_request_suggestions',
                    'note_tweet',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'entities.note.mentions.username',
                    'referenced_tweets.id',
                    'referenced_tweets.id.attachments.media_keys',
                    'referenced_tweets.id.author_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'affiliation',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'most_recent_tweet_id',
                    'name',
                    'parody',
                    'pinned_tweet_id',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_dm',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          partition: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(8),
            ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/firehose/stream/lang/ja',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(5),
              ),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'attachments',
                    'author_id',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_request_suggestions',
                    'note_tweet',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'entities.note.mentions.username',
                    'referenced_tweets.id',
                    'referenced_tweets.id.attachments.media_keys',
                    'referenced_tweets.id.author_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'affiliation',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'most_recent_tweet_id',
                    'name',
                    'parody',
                    'pinned_tweet_id',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_dm',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          partition: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2),
            ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/firehose/stream/lang/ko',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(5),
              ),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'attachments',
                    'author_id',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_request_suggestions',
                    'note_tweet',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'entities.note.mentions.username',
                    'referenced_tweets.id',
                    'referenced_tweets.id.attachments.media_keys',
                    'referenced_tweets.id.author_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'affiliation',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'most_recent_tweet_id',
                    'name',
                    'parody',
                    'pinned_tweet_id',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_dm',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          partition: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2),
            ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/firehose/stream/lang/pt',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(5),
              ),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'attachments',
                    'author_id',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_request_suggestions',
                    'note_tweet',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'entities.note.mentions.username',
                    'referenced_tweets.id',
                    'referenced_tweets.id.attachments.media_keys',
                    'referenced_tweets.id.author_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'affiliation',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'most_recent_tweet_id',
                    'name',
                    'parody',
                    'pinned_tweet_id',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_dm',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          partition: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2),
            ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/label/stream',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(5),
              ),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/sample/stream',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(5),
              ),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'attachments',
                    'author_id',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_request_suggestions',
                    'note_tweet',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'entities.note.mentions.username',
                    'referenced_tweets.id',
                    'referenced_tweets.id.attachments.media_keys',
                    'referenced_tweets.id.author_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'affiliation',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'most_recent_tweet_id',
                    'name',
                    'parody',
                    'pinned_tweet_id',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_dm',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/sample10/stream',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(5),
              ),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'attachments',
                    'author_id',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_request_suggestions',
                    'note_tweet',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'entities.note.mentions.username',
                    'referenced_tweets.id',
                    'referenced_tweets.id.attachments.media_keys',
                    'referenced_tweets.id.author_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'affiliation',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'most_recent_tweet_id',
                    'name',
                    'parody',
                    'pinned_tweet_id',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_dm',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          partition: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(2),
            ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/all',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          until_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(10),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          next_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          sort_order: Schema.optionalKey(Schema.Literals(['recency', 'relevancy'])),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_post_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_posts',
                    'username',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Place object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/recent',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ),
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(10),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          next_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          until_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          sort_order: Schema.optionalKey(Schema.Literals(['recency', 'relevancy'])),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_post_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_posts',
                    'username',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Place object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/stream',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(5),
              ),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'tweet.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'attachments',
                    'author_id',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'edit_history_tweet_ids',
                    'entities',
                    'geo',
                    'id',
                    'in_reply_to_user_id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_request_suggestions',
                    'note_tweet',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'referenced_tweets',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_tweet_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'entities.note.mentions.username',
                    'referenced_tweets.id',
                    'referenced_tweets.id.attachments.media_keys',
                    'referenced_tweets.id.author_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'affiliation',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'most_recent_tweet_id',
                    'name',
                    'parody',
                    'pinned_tweet_id',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_dm',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/stream/rules',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))).check(
                  Schema.isMaxLength(1000),
                ),
              ),
            ),
          ),
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length === 16, {
                expected: 'a string of 16 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/tweets/search/stream/rules',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dry_run: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          delete_all: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateRulesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/stream/rules/counts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'rules_count.fields': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/2/tweets/search/webhooks', (c) => { throw new Error('Not implemented') })
  .post(
    '/2/tweets/search/webhooks/:webhook_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/tweets/search/webhooks/:webhook_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: PostIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_post_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_posts',
                    'username',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Place object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/tweets/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: PostIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/:id/liking_users',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: PostIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/:id/quote_tweets',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: PostIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(10),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          exclude: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['replies', 'retweets'])).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_post_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_posts',
                    'username',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Place object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/:id/retweeted_by',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: PostIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/:id/retweets',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: PostIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_post_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_posts',
                    'username',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Place object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/tweets/:tweet_id/hidden',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tweet_id: PostIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(HidePostsReplyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/2/usage/credits', (c) => { throw new Error('Not implemented') })
  .get(
    '/2/usage/tweets',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          days: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(90),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(7))),
          'usage.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'cap_reset_day',
                    'daily_client_app_usage',
                    'daily_project_usage',
                    'project_cap',
                    'project_id',
                    'project_usage',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Usage object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(UserIdSchema).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/by',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usernames: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_]{1,15}$/))).check(
                Schema.isMinLength(1),
                Schema.isMaxLength(100),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/by/username/:username',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_]{1,15}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/compliance/stream',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backfill_minutes: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(5),
              ),
          ),
          partition: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(4),
            ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/me',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/me/followers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 16, {
                expected: 'a string of at least 16 characters',
              }),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/me/following',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 16, {
                expected: 'a string of at least 16 characters',
              }),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/personalized_trends',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'personalized_trend.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['category', 'post_count', 'trend_name', 'trending_since']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a PersonalizedTrend object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/public_keys',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(PublicKeyIdSchema).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
            ),
          ),
          'public_key.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'identity_public_key_signature',
                    'juicebox_config',
                    'public_key',
                    'public_key_version',
                    'signing_public_key',
                    'user_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a PublicKey object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/reposts_of_me',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_post_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_posts',
                    'username',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Place object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.check(
            Schema.isPattern(/^[\p{L}\p{M}\p{N}\p{Zs}_'’.@&"-]+$/u),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          next_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/affiliates',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          pagination_token: Schema.optionalKey(Schema.String),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/blocking',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 16, {
                expected: 'a string of at least 16 characters',
              }),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/blocking',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(UsersIdBlockRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/bookmarks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_post_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_posts',
                    'username',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Place object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/bookmarks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateUsersBookmarkRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/bookmarks/folders',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/bookmarks/folders',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateUsersBookmarkFolderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/bookmarks/folders/:folder_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          folder_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          pagination_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/bookmarks/:tweet_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema, tweet_id: PostIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/broadcasts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pagination_token: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/broadcasts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateUserBroadcastRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/broadcasts/:broadcast_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          broadcast_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/broadcasts/:broadcast_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          broadcast_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/users/:id/broadcasts/:broadcast_id/state',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          broadcast_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,24}$/)),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateUserBroadcastStateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/dm/block',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/dm/unblock',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/followed_lists',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(Schema.String),
          'list.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'created_at',
                    'description',
                    'follower_count',
                    'id',
                    'member_count',
                    'name',
                    'private',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a List object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literal('owner_id')).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/followed_lists',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(FollowListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/followed_lists/:list_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema, list_id: ListIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/followers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 16, {
                expected: 'a string of at least 16 characters',
              }),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/following',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 16, {
                expected: 'a string of at least 16 characters',
              }),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/following',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(FollowUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/liked_tweets',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(5),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_post_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_posts',
                    'username',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Place object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/likes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(LikePostRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/likes/:tweet_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema, tweet_id: PostIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/list_memberships',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(Schema.String),
          'list.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'created_at',
                    'description',
                    'follower_count',
                    'id',
                    'member_count',
                    'name',
                    'private',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a List object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literal('owner_id')).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/mentions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(5),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          until_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_post_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_posts',
                    'username',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Place object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/muting',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(Schema.String),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['affiliation', 'most_recent_post_id', 'pinned_post_id']),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/muting',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(MuteUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/owned_lists',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          pagination_token: Schema.optionalKey(Schema.String),
          'list.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'created_at',
                    'description',
                    'follower_count',
                    'id',
                    'member_count',
                    'name',
                    'private',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a List object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literal('owner_id')).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/pinned_lists',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'list.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'created_at',
                    'description',
                    'follower_count',
                    'id',
                    'member_count',
                    'name',
                    'private',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a List object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literal('owner_id')).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/pinned_lists',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(PinListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/pinned_lists/:list_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema, list_id: ListIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/public_keys',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'public_key.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'identity_public_key_signature',
                    'juicebox_config',
                    'public_key',
                    'public_key_version',
                    'signing_public_key',
                    'user_id',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a PublicKey object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/public_keys',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(AddUserPublicKeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/retweets',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(RepostPostRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/retweets/:source_tweet_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          source_tweet_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/sources',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/sources',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateUserSourceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/sources/:source_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          source_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,32}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/users/:id/sources/:source_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          source_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,32}$/)),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateUserSourceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/sources/:source_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: UserIdSchema,
          source_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{1,32}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/timelines/reverse_chronological',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          until_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          exclude: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['replies', 'retweets'])).check(Schema.isUnique()),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_post_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_posts',
                    'username',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Place object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/tweets',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: UserIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(5),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          pagination_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          since_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          until_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/))),
          exclude: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['replies', 'retweets'])).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ),
          ),
          'post.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article',
                    'article_title',
                    'attachments',
                    'card_uri',
                    'community_id',
                    'context_annotations',
                    'conversation_id',
                    'created_at',
                    'display_text_range',
                    'edit_controls',
                    'entities',
                    'geo',
                    'id',
                    'lang',
                    'matched_media_notes',
                    'media_metadata',
                    'non_public_metrics',
                    'note_post',
                    'note_request_suggestions',
                    'organic_metrics',
                    'paid_partnership',
                    'possibly_sensitive',
                    'promoted_metrics',
                    'public_metrics',
                    'reply_settings',
                    'scopes',
                    'source',
                    'suggested_source_links',
                    'suggested_source_links_with_counts',
                    'text',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Post object.' }),
          ),
          expansions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'article.cover_media',
                    'article.media_entities',
                    'attachments.media_keys',
                    'attachments.media_source_tweet',
                    'attachments.poll_ids',
                    'author_id',
                    'edit_history_post_ids',
                    'entities.mentions.username',
                    'geo.place_id',
                    'in_reply_to_user_id',
                    'referenced_posts',
                    'username',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ),
          ),
          'user.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'active_follower_count',
                    'confirmed_email',
                    'connection_status',
                    'created_at',
                    'description',
                    'entities',
                    'id',
                    'is_identity_verified',
                    'location',
                    'name',
                    'org_only',
                    'parody',
                    'profile_banner_url',
                    'profile_image_url',
                    'protected',
                    'public_metrics',
                    'receives_your_chat',
                    'receives_your_dm',
                    'subscriber_count',
                    'subscribes_to_you',
                    'subscription',
                    'subscription_type',
                    'url',
                    'username',
                    'verified',
                    'verified_followers_count',
                    'verified_type',
                    'withheld',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a User object.' }),
          ),
          'media.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'alt_text',
                    'duration_ms',
                    'height',
                    'media_key',
                    'non_public_metrics',
                    'organic_metrics',
                    'preview_image_url',
                    'promoted_metrics',
                    'public_metrics',
                    'revenue',
                    'type',
                    'url',
                    'variants',
                    'width',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Media object.' }),
          ),
          'poll.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'duration_minutes',
                    'end_datetime',
                    'id',
                    'options',
                    'voting_status',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Poll object.' }),
          ),
          'place.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'contained_within',
                    'country',
                    'country_code',
                    'full_name',
                    'geo',
                    'id',
                    'name',
                    'place_type',
                  ]),
                ).check(Schema.isMinLength(1), Schema.isUnique()),
              ),
            ).annotate({ description: 'The fields available for a Place object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:source_user_id/blocking/:target_user_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ source_user_id: UserIdSchema, target_user_id: UserIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:source_user_id/following/:target_user_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ source_user_id: UserIdSchema, target_user_id: UserIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:source_user_id/muting/:target_user_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ source_user_id: UserIdSchema, target_user_id: UserIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/webhooks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'webhook_config.fields': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['created_at', 'id', 'url', 'valid'])).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ).annotate({ description: 'The fields available for a WebhookConfig object.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/webhooks',
    sValidator('json', Schema.toStandardSchemaV1(CreateWebhooksRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/webhooks/replay',
    sValidator('json', Schema.toStandardSchemaV1(CreateWebhookReplayJobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/webhooks/:webhook_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/webhooks/:webhook_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook_id: Schema.String.check(Schema.isPattern(/^[0-9]{1,19}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
