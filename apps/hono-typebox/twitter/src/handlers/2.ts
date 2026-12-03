import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
  .post('/2/account', tbValidator('json', EnsureAccountRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/2/account_activity/subscriptions/count', (c) => { throw new Error('Not implemented') })
  .get(
    '/2/account_activity/webhooks/:webhook_id/subscriptions/all',
    tbValidator('param', Type.Object({ webhook_id: WebhookConfigIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/account_activity/webhooks/:webhook_id/subscriptions/all',
    tbValidator('param', Type.Object({ webhook_id: WebhookConfigIdSchema })),
    tbValidator('json', CreateAccountActivitySubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/account_activity/webhooks/:webhook_id/subscriptions/all/list',
    tbValidator('param', Type.Object({ webhook_id: WebhookConfigIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/account_activity/webhooks/:webhook_id/subscriptions/:user_id/all',
    tbValidator('param', Type.Object({ webhook_id: WebhookConfigIdSchema, user_id: UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/activity/stream',
    tbValidator(
      'query',
      Type.Object({
        backfill_minutes: Type.Optional(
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
              (value) => Number(value) <= 5,
              () => 'must be <= 5',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start_time: Type.Optional(Type.String({ format: 'date-time' })),
        end_time: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/activity/subscriptions',
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pagination_token: Type.Optional(Type.String({ minLength: 16 })),
        user_id: Type.Optional(UserIdSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/activity/subscriptions',
    tbValidator('json', CreateActivitySubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/activity/subscriptions',
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Array(Type.String({ pattern: '^[0-9]{1,19}$' }), { minItems: 1, maxItems: 100 }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/activity/subscriptions/:subscription_id',
    tbValidator(
      'param',
      Type.Object({ subscription_id: Type.String({ pattern: '^[0-9]{1,19}$' }) }),
    ),
    tbValidator('json', UpdateActivitySubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/activity/subscriptions/:subscription_id',
    tbValidator(
      'param',
      Type.Object({ subscription_id: Type.String({ pattern: '^[0-9]{1,19}$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/articles/draft', tbValidator('json', ArticleCreateDraftRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/2/articles/:article_id/publish',
    tbValidator('param', Type.Object({ article_id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/bots',
    tbValidator(
      'query',
      Type.Object({
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('affiliation'),
              Type.Literal('most_recent_post_id'),
              Type.Literal('pinned_post_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/bots', tbValidator('json', CreateBotRequestSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/2/bots/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    tbValidator('json', UpdateBotRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/bots/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/bots/:id/token',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    tbValidator('json', RotateBotTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/bots/:id/token',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/broadcasts',
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Optional(
          Type.Array(Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }), {
            minItems: 1,
            maxItems: 100,
          }),
        ),
        max_results: Type.Optional(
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
        pagination_token: Type.Optional(Type.String({ minLength: 1 })),
        'broadcast.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('available_for_replay'),
              Type.Literal('broadcast_id'),
              Type.Literal('chat_option'),
              Type.Literal('created_at_ms'),
              Type.Literal('end_ms'),
              Type.Literal('height'),
              Type.Literal('id'),
              Type.Literal('image_url'),
              Type.Literal('image_url_medium'),
              Type.Literal('image_url_small'),
              Type.Literal('is_high_latency'),
              Type.Literal('language'),
              Type.Literal('live_category_id'),
              Type.Literal('media_key'),
              Type.Literal('scheduled_end_ms'),
              Type.Literal('scheduled_start_ms'),
              Type.Literal('share_url'),
              Type.Literal('source_id'),
              Type.Literal('start_ms'),
              Type.Literal('state'),
              Type.Literal('title'),
              Type.Literal('total_watched'),
              Type.Literal('total_watching'),
              Type.Literal('tweet_id'),
              Type.Literal('twitter_user_id'),
              Type.Literal('updated_at_ms'),
              Type.Literal('width'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Broadcast object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/broadcasts', tbValidator('json', CreateBroadcastRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/2/broadcasts/categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/2/broadcasts/chat/moderators',
    tbValidator(
      'query',
      Type.Object({
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('affiliation'),
              Type.Literal('most_recent_post_id'),
              Type.Literal('pinned_post_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/broadcasts/chat/moderators',
    tbValidator('json', AddChatModeratorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/broadcasts/chat/moderators/:user_id',
    tbValidator('param', Type.Object({ user_id: Type.String({ pattern: '^[1-9][0-9]{0,18}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/broadcasts/chat/mutes',
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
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
        pagination_token: Type.Optional(Type.String({ minLength: 1 })),
        'broadcast_chat_mute.fields': Type.Optional(
          Type.Array(Type.Literal('end_at_ms'), {
            minItems: 1,
            uniqueItems: true,
            description: 'The fields available for a BroadcastChatMute object.',
          }),
        ),
        expansions: Type.Optional(
          Type.Array(Type.Literal('user_id'), { minItems: 1, uniqueItems: true }),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/broadcasts/chat/mutes', tbValidator('json', MuteChatUserRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/2/broadcasts/chat/mutes/:user_id',
    tbValidator('param', Type.Object({ user_id: Type.String({ pattern: '^[1-9][0-9]{0,18}$' }) })),
    tbValidator(
      'query',
      Type.Object({ broadcast_id: Type.Optional(Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/broadcasts/scheduled',
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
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
        oldest_start_time: Type.Optional(Type.String()),
        newest_start_time: Type.Optional(Type.String()),
        pagination_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/broadcasts/scheduled',
    tbValidator('json', CreateScheduledBroadcastRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/broadcasts/scheduled/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/broadcasts/scheduled/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }) })),
    tbValidator('json', UpdateScheduledBroadcastRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/broadcasts/scheduled/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }) })),
    tbValidator(
      'query',
      Type.Object({
        roll_forward: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/broadcasts/scheduled/:id/live',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/broadcasts/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }) })),
    tbValidator(
      'query',
      Type.Object({
        'broadcast.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('available_for_replay'),
              Type.Literal('broadcast_id'),
              Type.Literal('chat_option'),
              Type.Literal('created_at_ms'),
              Type.Literal('end_ms'),
              Type.Literal('height'),
              Type.Literal('id'),
              Type.Literal('image_url'),
              Type.Literal('image_url_medium'),
              Type.Literal('image_url_small'),
              Type.Literal('is_high_latency'),
              Type.Literal('language'),
              Type.Literal('live_category_id'),
              Type.Literal('media_key'),
              Type.Literal('scheduled_end_ms'),
              Type.Literal('scheduled_start_ms'),
              Type.Literal('share_url'),
              Type.Literal('source_id'),
              Type.Literal('start_ms'),
              Type.Literal('state'),
              Type.Literal('title'),
              Type.Literal('total_watched'),
              Type.Literal('total_watching'),
              Type.Literal('tweet_id'),
              Type.Literal('twitter_user_id'),
              Type.Literal('updated_at_ms'),
              Type.Literal('width'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Broadcast object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/broadcasts/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }) })),
    tbValidator('json', UpdateBroadcastRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/broadcasts/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/broadcasts/:id/chat',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }) })),
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pagination_token: Type.Optional(Type.String()),
        'broadcast_chat_message.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('author_name'),
              Type.Literal('author_username'),
              Type.Literal('broadcast_id'),
              Type.Literal('created_at_ms'),
              Type.Literal('id'),
              Type.Literal('relay_source'),
              Type.Literal('relay_user'),
              Type.Literal('reply_to'),
              Type.Literal('text'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a BroadcastChatMessage object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(Type.Literal('author_id'), { minItems: 1, uniqueItems: true }),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/broadcasts/:id/chat',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }) })),
    tbValidator('json', SendBroadcastChatRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/broadcasts/:id/chat/mutes',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }) })),
    tbValidator('json', MuteBroadcastChatUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/broadcasts/:id/chat/mutes/:user_id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }),
        user_id: Type.String({ pattern: '^[1-9][0-9]{0,18}$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/broadcasts/:id/chat/:message_id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }),
        message_id: Type.String({ pattern: '^[0-9]{1,19}$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/broadcasts/:id/state',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }) })),
    tbValidator('json', UpdateBroadcastStateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/calls', tbValidator('json', CreateCallRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/calls/scheduled',
    tbValidator(
      'query',
      Type.Object({
        start_time: Type.Optional(Type.String({ format: 'date-time' })),
        end_time: Type.Optional(Type.String({ format: 'date-time' })),
        max_results: Type.Optional(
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
        'scheduled_call.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('calendar'),
              Type.Literal('call_id'),
              Type.Literal('description'),
              Type.Literal('end_time'),
              Type.Literal('id'),
              Type.Literal('join_url'),
              Type.Literal('occurrence_start_time'),
              Type.Literal('recurrence'),
              Type.Literal('start_time'),
              Type.Literal('status'),
              Type.Literal('time_zone'),
              Type.Literal('title'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a ScheduledCall object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('call_id'),
              Type.Literal('invitees'),
              Type.Literal('organizer_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'call.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('id'),
              Type.Literal('join_policy'),
              Type.Literal('join_url'),
              Type.Literal('participant_count'),
              Type.Literal('title'),
              Type.Literal('viewer_may_join'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Call object.',
            },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/calls/scheduled', tbValidator('json', ScheduleCallRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/calls/scheduled/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    tbValidator(
      'query',
      Type.Object({
        'scheduled_call.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('calendar'),
              Type.Literal('call_id'),
              Type.Literal('description'),
              Type.Literal('end_time'),
              Type.Literal('id'),
              Type.Literal('join_url'),
              Type.Literal('occurrence_start_time'),
              Type.Literal('recurrence'),
              Type.Literal('start_time'),
              Type.Literal('status'),
              Type.Literal('time_zone'),
              Type.Literal('title'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a ScheduledCall object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('call_id'),
              Type.Literal('invitees'),
              Type.Literal('organizer_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'call.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('id'),
              Type.Literal('join_policy'),
              Type.Literal('join_url'),
              Type.Literal('participant_count'),
              Type.Literal('title'),
              Type.Literal('viewer_may_join'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Call object.',
            },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/calls/scheduled/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    tbValidator('json', UpdateScheduledCallRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/calls/scheduled/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    tbValidator(
      'query',
      Type.Object({
        scope: Type.Optional(
          Type.Union([
            Type.Literal('all'),
            Type.Literal('this'),
            Type.Literal('this_and_following'),
          ]),
        ),
        occurrence_start_time: Type.Optional(Type.String({ format: 'date-time' })),
        notify_invitees: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/calls/scheduled/:id/rsvp',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    tbValidator('json', RespondToScheduledCallRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/calls/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[A-Za-z0-9_-]{1,64}$' }) })),
    tbValidator(
      'query',
      Type.Object({
        'call.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('id'),
              Type.Literal('join_policy'),
              Type.Literal('join_url'),
              Type.Literal('participant_count'),
              Type.Literal('title'),
              Type.Literal('viewer_may_join'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Call object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(Type.Literal('host_id'), { minItems: 1, uniqueItems: true }),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/calls/:id/join',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[A-Za-z0-9_-]{1,64}$' }) })),
    tbValidator('json', JoinCallRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/calls/:id/leave',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[A-Za-z0-9_-]{1,64}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/conversations',
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '200' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pagination_token: Type.Optional(Type.String()),
        unread_only: Type.Optional(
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
        type: Type.Optional(Type.Union([Type.Literal('direct'), Type.Literal('group')])),
        is_archived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        is_muted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        participant_ids: Type.Optional(
          Type.Array(Type.String({ pattern: '^[0-9]{1,19}$' }), {
            minItems: 1,
            maxItems: 10,
            uniqueItems: true,
          }),
        ),
        participant_query: Type.Optional(Type.String({ minLength: 1, maxLength: 50 })),
        start_time: Type.Optional(Type.String({ format: 'date-time' })),
        end_time: Type.Optional(Type.String({ format: 'date-time' })),
        'chat_conversation.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('admin_settings'),
              Type.Literal('created_at'),
              Type.Literal('group_avatar_url'),
              Type.Literal('group_description'),
              Type.Literal('group_description_key_version'),
              Type.Literal('group_name'),
              Type.Literal('id'),
              Type.Literal('invite'),
              Type.Literal('is_archived'),
              Type.Literal('is_muted'),
              Type.Literal('last_read_event_id'),
              Type.Literal('message_ttl_ms'),
              Type.Literal('newest_event_id'),
              Type.Literal('pending_member_ids'),
              Type.Literal('screen_capture_blocking_enabled'),
              Type.Literal('screen_capture_detection_enabled'),
              Type.Literal('type'),
              Type.Literal('unread'),
              Type.Literal('updated_at'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a ChatConversation object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('admin_ids'),
              Type.Literal('member_ids'),
              Type.Literal('participant_ids'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/group',
    tbValidator('json', CreateChatConversationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/chat/conversations/group/initialize', (c) => { throw new Error('Not implemented') })
  .get(
    '/2/chat/conversations/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        'chat_conversation.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('admin_settings'),
              Type.Literal('created_at'),
              Type.Literal('group_avatar_url'),
              Type.Literal('group_description'),
              Type.Literal('group_description_key_version'),
              Type.Literal('group_name'),
              Type.Literal('id'),
              Type.Literal('invite'),
              Type.Literal('is_archived'),
              Type.Literal('is_muted'),
              Type.Literal('last_read_event_id'),
              Type.Literal('message_ttl_ms'),
              Type.Literal('newest_event_id'),
              Type.Literal('pending_member_ids'),
              Type.Literal('screen_capture_blocking_enabled'),
              Type.Literal('screen_capture_detection_enabled'),
              Type.Literal('type'),
              Type.Literal('unread'),
              Type.Literal('updated_at'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a ChatConversation object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('admin_ids'),
              Type.Literal('member_ids'),
              Type.Literal('participant_ids'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/chat/conversations/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^g[0-9]{1,19}$' }) })),
    tbValidator('json', UpdateChatGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/chat/conversations/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
      }),
    ),
    tbValidator('json', DeleteChatConversationLegacyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/conversations/:id/admin_requests',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^g[0-9]{1,19}$' }) })),
    tbValidator(
      'query',
      Type.Object({
        pagination_token: Type.Optional(Type.String()),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('affiliation'),
              Type.Literal('most_recent_post_id'),
              Type.Literal('pinned_post_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/admin_requests',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^g[0-9]{1,19}$' }) })),
    tbValidator('json', CreateChatGroupAdminRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/admin_requests/:user_id/approve',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^g[0-9]{1,19}$' }),
        user_id: Type.String({ pattern: '^[0-9]{1,19}$' }),
      }),
    ),
    tbValidator('json', ApproveChatGroupAdminRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/admin_requests/:user_id/reject',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^g[0-9]{1,19}$' }),
        user_id: Type.String({ pattern: '^[0-9]{1,19}$' }),
      }),
    ),
    tbValidator('json', RejectChatGroupAdminRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/chat/conversations/:id/admin_settings',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^g[0-9]{1,19}$' }) })),
    tbValidator('json', UpdateChatGroupAdminSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/admins',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^g[0-9]{1,19}$' }) })),
    tbValidator('json', AddChatGroupAdminsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/admins/remove',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^g[0-9]{1,19}$' }) })),
    tbValidator('json', RemoveChatGroupAdminsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/archive',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
      }),
    ),
    tbValidator('json', ArchiveChatConversationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/chat/conversations/:id/archive',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
      }),
    ),
    tbValidator('json', UnarchiveChatConversationLegacyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/delete',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
      }),
    ),
    tbValidator('json', DeleteChatConversationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/conversations/:id/events',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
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
        pagination_token: Type.Optional(Type.String()),
        'chat_message_event.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('conversation_id'),
              Type.Literal('conversation_key_version'),
              Type.Literal('conversation_token'),
              Type.Literal('created_at'),
              Type.Literal('encoded_event'),
              Type.Literal('id'),
              Type.Literal('is_trusted'),
              Type.Literal('message_event_signature'),
              Type.Literal('previous_id'),
              Type.Literal('sender_id'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a ChatMessageEvent object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/invite',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^g[0-9]{1,19}$' }) })),
    tbValidator('json', EnableChatGroupInviteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/invite/disable',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^g[0-9]{1,19}$' }) })),
    tbValidator('json', DisableChatGroupInviteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/conversations/:id/invites/:token',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^g[0-9]{1,19}$' }),
        token: Type.String({ pattern: '^[A-Za-z0-9_-]{10}$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        'chat_group_invite.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('conversation_id'),
              Type.Literal('expires_at'),
              Type.Literal('group_avatar_url'),
              Type.Literal('group_name'),
              Type.Literal('invite_url'),
              Type.Literal('join_state'),
              Type.Literal('member_count'),
              Type.Literal('token'),
              Type.Literal('welcome_message'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a ChatGroupInvite object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/join_requests',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^g[0-9]{1,19}$' }) })),
    tbValidator('json', CreateChatGroupJoinRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/join_requests/reject',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^g[0-9]{1,19}$' }) })),
    tbValidator('json', RejectChatGroupJoinRequestsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/keys',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
      }),
    ),
    tbValidator('json', AddConversationKeysRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/members',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
      }),
    ),
    tbValidator('json', AddChatGroupMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/members/remove',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
      }),
    ),
    tbValidator('json', RemoveChatGroupMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/chat/conversations/:id/message_ttl',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
      }),
    ),
    tbValidator('json', UpdateChatConversationMessageTtlRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/message_ttl/remove',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
      }),
    ),
    tbValidator('json', DeleteChatConversationMessageTtlRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/messages',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
      }),
    ),
    tbValidator('json', SendChatMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/messages/delete',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
      }),
    ),
    tbValidator('json', DeleteChatMessagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/mute',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
      }),
    ),
    tbValidator('json', MuteChatConversationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/conversations/:id/pinned_messages',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        pagination_token: Type.Optional(Type.String({ pattern: '^[0-9]{1,19}$' })),
        'chat_pinned_message.fields': Type.Optional(
          Type.Array(Type.Literal('encoded_event'), {
            minItems: 1,
            uniqueItems: true,
            description: 'The fields available for a ChatPinnedMessage object.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/read',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
      }),
    ),
    tbValidator('json', MarkChatConversationReadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/chat/conversations/:id/screen_capture',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
      }),
    ),
    tbValidator('json', UpdateChatConversationScreenCaptureRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/typing',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/unarchive',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
      }),
    ),
    tbValidator('json', UnarchiveChatConversationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/unmute',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
      }),
    ),
    tbValidator('json', UnmuteChatConversationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/unread',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/media/upload/initialize',
    tbValidator('json', ChatMediaUploadInitializeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/media/upload/:id/append',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ChatMediaUploadAppendRequestSchema),
    tbValidator(
      'form',
      Type.Object(
        {
          conversation_id: Type.String({
            description: 'The XChat conversation the upload belongs to.',
          }),
          media: Type.Union([Type.String(), Type.String()], {
            description:
              'The media segment bytes: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
          }),
          media_hash_key: Type.String({
            description: 'The media hash key returned by the initialize step.',
          }),
          segment_index: Codec(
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
              (value) => Number(value) <= 999,
              () => 'must be <= 999',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/media/upload/:id/finalize',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    tbValidator('json', ChatMediaUploadFinalizeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/media/:id/:media_hash_key',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$' }),
        media_hash_key: Type.String({ pattern: '^[a-zA-Z0-9]{1,50}$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/message_requests',
    tbValidator(
      'query',
      Type.Object({
        inbox_type: Type.Optional(
          Type.Union([Type.Literal('you_may_know'), Type.Literal('low_quality')], {
            default: 'you_may_know',
          }),
        ),
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pagination_token: Type.Optional(Type.String({ pattern: '^[0-9]{1,10}$' })),
        'chat_message_request.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('conversation_id'),
              Type.Literal('conversation_key_events'),
              Type.Literal('encoded_message_create_event'),
              Type.Literal('has_more_events'),
              Type.Literal('message_events'),
              Type.Literal('sender_id'),
              Type.Literal('sender_recently_modified_profile'),
              Type.Literal('social_proof_user_ids'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a ChatMessageRequest object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/message_requests/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19})$' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        'chat_message_request_detail.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('conversation_id'),
              Type.Literal('conversation_key_events'),
              Type.Literal('has_more_events'),
              Type.Literal('message_events'),
              Type.Literal('message_request_state'),
              Type.Literal('participant_id'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a ChatMessageRequestDetail object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/message_requests/:id/accept',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ pattern: '^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19})$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/settings',
    tbValidator(
      'query',
      Type.Object({
        'chat_settings.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('allow_dms_from'),
              Type.Literal('always_allow_dms_from_subscribers'),
              Type.Literal('av_settings'),
              Type.Literal('dm_quality_filter'),
              Type.Literal('dm_receipt_settings'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a ChatSettings object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/2/chat/settings', tbValidator('json', UpdateChatSettingsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/communities/search',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String({ minLength: 1, maxLength: 4096 }),
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 10,
                () => 'must be >= 10',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        next_token: Type.Optional(Type.String({ minLength: 1 })),
        pagination_token: Type.Optional(Type.String({ minLength: 1 })),
        'community.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('access'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('id'),
              Type.Literal('join_policy'),
              Type.Literal('member_count'),
              Type.Literal('name'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Community object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/communities/:id',
    tbValidator('param', Type.Object({ id: CommunityIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        'community.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('access'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('id'),
              Type.Literal('join_policy'),
              Type.Literal('member_count'),
              Type.Literal('name'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Community object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/compliance/jobs',
    tbValidator(
      'query',
      Type.Object({
        type: Type.Union([Type.Literal('tweets'), Type.Literal('users')]),
        status: Type.Optional(
          Type.Union([
            Type.Literal('created'),
            Type.Literal('in_progress'),
            Type.Literal('failed'),
            Type.Literal('complete'),
          ]),
        ),
        'compliance_job.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('created_at'),
              Type.Literal('download_expires_at'),
              Type.Literal('download_url'),
              Type.Literal('id'),
              Type.Literal('name'),
              Type.Literal('resumable'),
              Type.Literal('status'),
              Type.Literal('type'),
              Type.Literal('upload_expires_at'),
              Type.Literal('upload_url'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a ComplianceJob object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/compliance/jobs',
    tbValidator(
      'query',
      Type.Object({
        'compliance_job.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('created_at'),
              Type.Literal('download_expires_at'),
              Type.Literal('download_url'),
              Type.Literal('id'),
              Type.Literal('name'),
              Type.Literal('resumable'),
              Type.Literal('status'),
              Type.Literal('type'),
              Type.Literal('upload_expires_at'),
              Type.Literal('upload_url'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a ComplianceJob object.',
            },
          ),
        ),
      }),
    ),
    tbValidator('json', CreateComplianceJobsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/compliance/jobs/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    tbValidator(
      'query',
      Type.Object({
        'compliance_job.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('created_at'),
              Type.Literal('download_expires_at'),
              Type.Literal('download_url'),
              Type.Literal('id'),
              Type.Literal('name'),
              Type.Literal('resumable'),
              Type.Literal('status'),
              Type.Literal('type'),
              Type.Literal('upload_expires_at'),
              Type.Literal('upload_url'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a ComplianceJob object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/compliance/jobs/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    tbValidator(
      'query',
      Type.Object({
        'compliance_job.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('created_at'),
              Type.Literal('download_expires_at'),
              Type.Literal('download_url'),
              Type.Literal('id'),
              Type.Literal('name'),
              Type.Literal('resumable'),
              Type.Literal('status'),
              Type.Literal('type'),
              Type.Literal('upload_expires_at'),
              Type.Literal('upload_url'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a ComplianceJob object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/compliance/jobs/:id/download',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    tbValidator(
      'query',
      Type.Object({
        token: Type.String(),
        'compliance_job.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('created_at'),
              Type.Literal('download_expires_at'),
              Type.Literal('download_url'),
              Type.Literal('id'),
              Type.Literal('name'),
              Type.Literal('resumable'),
              Type.Literal('status'),
              Type.Literal('type'),
              Type.Literal('upload_expires_at'),
              Type.Literal('upload_url'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a ComplianceJob object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/compliance/jobs/:id/upload',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    tbValidator(
      'query',
      Type.Object({
        token: Type.String(),
        'compliance_job.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('created_at'),
              Type.Literal('download_expires_at'),
              Type.Literal('download_url'),
              Type.Literal('id'),
              Type.Literal('name'),
              Type.Literal('resumable'),
              Type.Literal('status'),
              Type.Literal('type'),
              Type.Literal('upload_expires_at'),
              Type.Literal('upload_url'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a ComplianceJob object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/connections',
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Type.Union([Type.Literal('active'), Type.Literal('inactive'), Type.Literal('all')], {
            default: 'active',
          }),
        ),
        endpoints: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('filtered_stream'),
              Type.Literal('sample_stream'),
              Type.Literal('sample10_stream'),
              Type.Literal('firehose_stream'),
              Type.Literal('tweets_compliance_stream'),
              Type.Literal('users_compliance_stream'),
              Type.Literal('tweet_label_stream'),
              Type.Literal('firehose_stream_lang_en'),
              Type.Literal('firehose_stream_lang_ja'),
              Type.Literal('firehose_stream_lang_ko'),
              Type.Literal('firehose_stream_lang_pt'),
              Type.Literal('likes_firehose_stream'),
              Type.Literal('likes_sample10_stream'),
              Type.Literal('likes_compliance_stream'),
            ]),
            { uniqueItems: true },
          ),
        ),
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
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
        pagination_token: Type.Optional(Type.String()),
        'connection.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('client_ip'),
              Type.Literal('connected_at'),
              Type.Literal('disconnect_reason'),
              Type.Literal('disconnected_at'),
              Type.Literal('endpoint_name'),
              Type.Literal('id'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Connection object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/2/connections', tbValidator('json', DeleteConnectionsByUuidsRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/2/connections/all', (c) => { throw new Error('Not implemented') })
  .delete(
    '/2/connections/:endpoint_id',
    tbValidator(
      'param',
      Type.Object({
        endpoint_id: Type.Union([
          Type.Literal('filtered_stream'),
          Type.Literal('sample_stream'),
          Type.Literal('sample10_stream'),
          Type.Literal('firehose_stream'),
          Type.Literal('tweets_compliance_stream'),
          Type.Literal('users_compliance_stream'),
          Type.Literal('tweet_label_stream'),
          Type.Literal('firehose_stream_lang_en'),
          Type.Literal('firehose_stream_lang_ja'),
          Type.Literal('firehose_stream_lang_ko'),
          Type.Literal('firehose_stream_lang_pt'),
          Type.Literal('likes_firehose_stream'),
          Type.Literal('likes_sample10_stream'),
          Type.Literal('likes_compliance_stream'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/dm_conversations',
    tbValidator('json', CreateDirectMessagesConversationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_conversations/media/:dm_id/:media_id/:resource_id',
    tbValidator(
      'param',
      Type.Object({ dm_id: Type.String(), media_id: Type.String(), resource_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_conversations/with/:participant_id/dm_events',
    tbValidator(
      'param',
      Type.Object({ participant_id: Type.String({ pattern: '^[0-9]{1,19}$' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
        pagination_token: Type.Optional(Type.String({ minLength: 16 })),
        event_types: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('MessageCreate'),
              Type.Literal('ParticipantsJoin'),
              Type.Literal('ParticipantsLeave'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              default: ['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'],
            },
          ),
        ),
        'dm_event.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('attachments'),
              Type.Literal('created_at'),
              Type.Literal('dm_conversation_id'),
              Type.Literal('entities'),
              Type.Literal('event_type'),
              Type.Literal('id'),
              Type.Literal('text'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a DmEvent object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('attachments.media_keys'),
              Type.Literal('attachments.media_keys'),
              Type.Literal('participant_ids'),
              Type.Literal('referenced_posts'),
              Type.Literal('sender_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
        'media.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alt_text'),
              Type.Literal('duration_ms'),
              Type.Literal('height'),
              Type.Literal('media_key'),
              Type.Literal('non_public_metrics'),
              Type.Literal('organic_metrics'),
              Type.Literal('preview_image_url'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('revenue'),
              Type.Literal('type'),
              Type.Literal('url'),
              Type.Literal('variants'),
              Type.Literal('width'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Media object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/dm_conversations/with/:participant_id/messages',
    tbValidator(
      'param',
      Type.Object({ participant_id: Type.String({ pattern: '^[0-9]{1,19}$' }) }),
    ),
    tbValidator('json', CreateDirectMessagesByParticipantIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/dm_conversations/:dm_conversation_id/messages',
    tbValidator('param', Type.Object({ dm_conversation_id: Type.String() })),
    tbValidator('json', CreateDirectMessagesByConversationIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_conversations/:id/dm_events',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ pattern: '^([0-9]{1,19}-[0-9]{1,19}|[0-9]{15,19})$' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
        pagination_token: Type.Optional(Type.String({ minLength: 16 })),
        event_types: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('MessageCreate'),
              Type.Literal('ParticipantsJoin'),
              Type.Literal('ParticipantsLeave'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              default: ['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'],
            },
          ),
        ),
        'dm_event.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('attachments'),
              Type.Literal('created_at'),
              Type.Literal('dm_conversation_id'),
              Type.Literal('entities'),
              Type.Literal('event_type'),
              Type.Literal('id'),
              Type.Literal('text'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a DmEvent object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('attachments.media_keys'),
              Type.Literal('attachments.media_keys'),
              Type.Literal('participant_ids'),
              Type.Literal('referenced_posts'),
              Type.Literal('sender_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
        'media.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alt_text'),
              Type.Literal('duration_ms'),
              Type.Literal('height'),
              Type.Literal('media_key'),
              Type.Literal('non_public_metrics'),
              Type.Literal('organic_metrics'),
              Type.Literal('preview_image_url'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('revenue'),
              Type.Literal('type'),
              Type.Literal('url'),
              Type.Literal('variants'),
              Type.Literal('width'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Media object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_events',
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
        pagination_token: Type.Optional(Type.String({ minLength: 16 })),
        event_types: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('MessageCreate'),
              Type.Literal('ParticipantsJoin'),
              Type.Literal('ParticipantsLeave'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              default: ['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'],
            },
          ),
        ),
        'dm_event.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('attachments'),
              Type.Literal('created_at'),
              Type.Literal('dm_conversation_id'),
              Type.Literal('entities'),
              Type.Literal('event_type'),
              Type.Literal('id'),
              Type.Literal('text'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a DmEvent object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('attachments.media_keys'),
              Type.Literal('attachments.media_keys'),
              Type.Literal('participant_ids'),
              Type.Literal('referenced_posts'),
              Type.Literal('sender_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
        'media.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alt_text'),
              Type.Literal('duration_ms'),
              Type.Literal('height'),
              Type.Literal('media_key'),
              Type.Literal('non_public_metrics'),
              Type.Literal('organic_metrics'),
              Type.Literal('preview_image_url'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('revenue'),
              Type.Literal('type'),
              Type.Literal('url'),
              Type.Literal('variants'),
              Type.Literal('width'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Media object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_events/:event_id',
    tbValidator('param', Type.Object({ event_id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    tbValidator(
      'query',
      Type.Object({
        'dm_event.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('attachments'),
              Type.Literal('created_at'),
              Type.Literal('dm_conversation_id'),
              Type.Literal('entities'),
              Type.Literal('event_type'),
              Type.Literal('id'),
              Type.Literal('text'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a DmEvent object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('attachments.media_keys'),
              Type.Literal('attachments.media_keys'),
              Type.Literal('participant_ids'),
              Type.Literal('referenced_posts'),
              Type.Literal('sender_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
        'media.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alt_text'),
              Type.Literal('duration_ms'),
              Type.Literal('height'),
              Type.Literal('media_key'),
              Type.Literal('non_public_metrics'),
              Type.Literal('organic_metrics'),
              Type.Literal('preview_image_url'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('revenue'),
              Type.Literal('type'),
              Type.Literal('url'),
              Type.Literal('variants'),
              Type.Literal('width'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Media object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/dm_events/:event_id',
    tbValidator('param', Type.Object({ event_id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/likes/compliance/stream',
    tbValidator(
      'query',
      Type.Object({
        backfill_minutes: Type.Optional(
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
              (value) => Number(value) <= 5,
              () => 'must be <= 5',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start_time: Type.Optional(Type.String({ format: 'date-time' })),
        end_time: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/likes/firehose/stream',
    tbValidator(
      'query',
      Type.Object({
        backfill_minutes: Type.Optional(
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
              (value) => Number(value) <= 5,
              () => 'must be <= 5',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        partition: Codec(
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
            (value) => Number(value) <= 20,
            () => 'must be <= 20',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        start_time: Type.Optional(Type.String({ format: 'date-time' })),
        end_time: Type.Optional(Type.String({ format: 'date-time' })),
        'like_with_tweet_author.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('attachments_media_keys'),
              Type.Literal('created_at'),
              Type.Literal('id'),
              Type.Literal('liked_tweet_author_id'),
              Type.Literal('liked_tweet_id'),
              Type.Literal('timestamp_ms'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('attachments.media_keys'),
              Type.Literal('liked_tweet_author_id'),
              Type.Literal('liked_tweet_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'media.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alt_text'),
              Type.Literal('duration_ms'),
              Type.Literal('height'),
              Type.Literal('media_key'),
              Type.Literal('non_public_metrics'),
              Type.Literal('organic_metrics'),
              Type.Literal('preview_image_url'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('type'),
              Type.Literal('url'),
              Type.Literal('variants'),
              Type.Literal('width'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('affiliation'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('most_recent_tweet_id'),
              Type.Literal('name'),
              Type.Literal('parody'),
              Type.Literal('pinned_tweet_id'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'tweet.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('attachments'),
              Type.Literal('author_id'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('edit_history_tweet_ids'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('in_reply_to_user_id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('note_tweet'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('referenced_tweets'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/likes/sample10/stream',
    tbValidator(
      'query',
      Type.Object({
        backfill_minutes: Type.Optional(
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
              (value) => Number(value) <= 5,
              () => 'must be <= 5',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        partition: Codec(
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
            (value) => Number(value) <= 2,
            () => 'must be <= 2',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        start_time: Type.Optional(Type.String({ format: 'date-time' })),
        end_time: Type.Optional(Type.String({ format: 'date-time' })),
        'like_with_tweet_author.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('attachments_media_keys'),
              Type.Literal('created_at'),
              Type.Literal('id'),
              Type.Literal('liked_tweet_author_id'),
              Type.Literal('liked_tweet_id'),
              Type.Literal('timestamp_ms'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('attachments.media_keys'),
              Type.Literal('liked_tweet_author_id'),
              Type.Literal('liked_tweet_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'media.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alt_text'),
              Type.Literal('duration_ms'),
              Type.Literal('height'),
              Type.Literal('media_key'),
              Type.Literal('non_public_metrics'),
              Type.Literal('organic_metrics'),
              Type.Literal('preview_image_url'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('type'),
              Type.Literal('url'),
              Type.Literal('variants'),
              Type.Literal('width'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('affiliation'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('most_recent_tweet_id'),
              Type.Literal('name'),
              Type.Literal('parody'),
              Type.Literal('pinned_tweet_id'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'tweet.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('attachments'),
              Type.Literal('author_id'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('edit_history_tweet_ids'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('in_reply_to_user_id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('note_tweet'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('referenced_tweets'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/lists', tbValidator('json', CreateListsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/lists/:id',
    tbValidator('param', Type.Object({ id: ListIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        'list.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('follower_count'),
              Type.Literal('id'),
              Type.Literal('member_count'),
              Type.Literal('name'),
              Type.Literal('private'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a List object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(Type.Literal('owner_id'), { minItems: 1, uniqueItems: true }),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/lists/:id',
    tbValidator('param', Type.Object({ id: ListIdSchema })),
    tbValidator('json', UpdateListsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/2/lists/:id', tbValidator('param', Type.Object({ id: ListIdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/lists/:id/followers',
    tbValidator('param', Type.Object({ id: ListIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
        pagination_token: Type.Optional(Type.String()),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('affiliation'),
              Type.Literal('most_recent_post_id'),
              Type.Literal('pinned_post_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/lists/:id/members',
    tbValidator('param', Type.Object({ id: ListIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
        pagination_token: Type.Optional(Type.String()),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('affiliation'),
              Type.Literal('most_recent_post_id'),
              Type.Literal('pinned_post_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/lists/:id/members',
    tbValidator('param', Type.Object({ id: ListIdSchema })),
    tbValidator('json', AddListsMemberRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/lists/:id/members/:user_id',
    tbValidator('param', Type.Object({ id: ListIdSchema, user_id: UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/lists/:id/tweets',
    tbValidator('param', Type.Object({ id: ListIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
        pagination_token: Type.Optional(Type.String({ minLength: 1 })),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article.cover_media'),
              Type.Literal('article.media_entities'),
              Type.Literal('attachments.media_keys'),
              Type.Literal('attachments.media_source_tweet'),
              Type.Literal('attachments.poll_ids'),
              Type.Literal('author_id'),
              Type.Literal('edit_history_post_ids'),
              Type.Literal('entities.mentions.username'),
              Type.Literal('geo.place_id'),
              Type.Literal('in_reply_to_user_id'),
              Type.Literal('referenced_posts'),
              Type.Literal('username'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        'media.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alt_text'),
              Type.Literal('duration_ms'),
              Type.Literal('height'),
              Type.Literal('media_key'),
              Type.Literal('non_public_metrics'),
              Type.Literal('organic_metrics'),
              Type.Literal('preview_image_url'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('revenue'),
              Type.Literal('type'),
              Type.Literal('url'),
              Type.Literal('variants'),
              Type.Literal('width'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Media object.',
            },
          ),
        ),
        'poll.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('duration_minutes'),
              Type.Literal('end_datetime'),
              Type.Literal('id'),
              Type.Literal('options'),
              Type.Literal('voting_status'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Poll object.',
            },
          ),
        ),
        'place.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('contained_within'),
              Type.Literal('country'),
              Type.Literal('country_code'),
              Type.Literal('full_name'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('name'),
              Type.Literal('place_type'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Place object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/media',
    tbValidator(
      'query',
      Type.Object({
        media_keys: Type.Array(Type.String({ pattern: '^([0-9]+)_([0-9]+)$' }), {
          minItems: 1,
          maxItems: 100,
        }),
        'media.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alt_text'),
              Type.Literal('duration_ms'),
              Type.Literal('height'),
              Type.Literal('media_key'),
              Type.Literal('non_public_metrics'),
              Type.Literal('organic_metrics'),
              Type.Literal('preview_image_url'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('revenue'),
              Type.Literal('type'),
              Type.Literal('url'),
              Type.Literal('variants'),
              Type.Literal('width'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Media object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/media/amplify/posts',
    tbValidator('json', AddPostToAmplifyProgramsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/2/media/amplify/programs', (c) => { throw new Error('Not implemented') })
  .get(
    '/2/media/amplify/programs/:program_id',
    tbValidator(
      'param',
      Type.Object({ program_id: Type.String({ pattern: '^[A-Za-z0-9_-]{1,64}$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/media/amplify/programs/:program_id/posts',
    tbValidator(
      'param',
      Type.Object({ program_id: Type.String({ pattern: '^[A-Za-z0-9_-]{1,64}$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/media/analytics',
    tbValidator(
      'query',
      Type.Object({
        media_keys: Type.Array(Type.String({ pattern: '^([0-9]+)_([0-9]+)$' }), {
          minItems: 1,
          maxItems: 100,
        }),
        start_time: Type.String({ format: 'date-time' }),
        end_time: Type.String({ format: 'date-time' }),
        granularity: Type.Optional(
          Type.Union([Type.Literal('hourly'), Type.Literal('daily'), Type.Literal('total')], {
            default: 'daily',
          }),
        ),
        'media_analytics.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('cta_url_clicks'),
              Type.Literal('cta_watch_clicks'),
              Type.Literal('media_key'),
              Type.Literal('play_from_tap'),
              Type.Literal('playback25'),
              Type.Literal('playback50'),
              Type.Literal('playback75'),
              Type.Literal('playback_complete'),
              Type.Literal('playback_start'),
              Type.Literal('timestamp'),
              Type.Literal('timestamped_metrics'),
              Type.Literal('video_views'),
              Type.Literal('watch_time_ms'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a MediaAnalytics object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/media/library', tbValidator('json', AddMediaToLibraryRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/media/library/categories',
    tbValidator(
      'query',
      Type.Object({
        lang: Type.Optional(Type.String({ pattern: '^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*$' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/media/library/:media_key',
    tbValidator('param', Type.Object({ media_key: Type.String({ pattern: '^[0-9]+_[0-9]+$' }) })),
    tbValidator('json', UpdateMediaInLibraryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/media/library/:media_key',
    tbValidator('param', Type.Object({ media_key: Type.String({ pattern: '^[0-9]+_[0-9]+$' }) })),
    tbValidator('json', RemoveMediaFromLibraryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/media/metadata', tbValidator('json', CreateMediaMetadataRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/2/media/subtitles', tbValidator('json', CreateMediaSubtitlesRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/2/media/subtitles', tbValidator('json', DeleteMediaSubtitlesRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/media/upload',
    tbValidator(
      'query',
      Type.Object({ media_id: MediaIdSchema, command: Type.Optional(Type.Literal('STATUS')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/media/upload',
    tbValidator('json', MediaUploadRequestSchema),
    tbValidator('form', MediaUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/media/upload/initialize',
    tbValidator('json', InitializeMediaUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/media/upload/:id/append',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    tbValidator('json', AppendMediaUploadRequestSchema),
    tbValidator(
      'form',
      Type.Object(
        {
          media: Type.Union([Type.String(), Type.String()], {
            description:
              'One segment of the file: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
          }),
          segment_index: Codec(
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
              (value) => Number(value) <= 9999,
              () => 'must be <= 9999',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/media/upload/:id/finalize',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/media/:media_key',
    tbValidator(
      'param',
      Type.Object({ media_key: Type.String({ pattern: '^([0-9]+)_([0-9]+)$' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        'media.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alt_text'),
              Type.Literal('duration_ms'),
              Type.Literal('height'),
              Type.Literal('media_key'),
              Type.Literal('non_public_metrics'),
              Type.Literal('organic_metrics'),
              Type.Literal('preview_image_url'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('revenue'),
              Type.Literal('type'),
              Type.Literal('url'),
              Type.Literal('variants'),
              Type.Literal('width'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Media object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/news/search',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String({ minLength: 1, maxLength: 2048 }),
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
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
        max_age_hours: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '168' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 720,
              () => 'must be <= 720',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'news.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('category'),
              Type.Literal('cluster_posts_results'),
              Type.Literal('contexts'),
              Type.Literal('contexts'),
              Type.Literal('contexts'),
              Type.Literal('contexts'),
              Type.Literal('disclaimer'),
              Type.Literal('hook'),
              Type.Literal('id'),
              Type.Literal('keywords'),
              Type.Literal('name'),
              Type.Literal('summary'),
              Type.Literal('updated_at'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a News object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/news/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    tbValidator(
      'query',
      Type.Object({
        'news.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('category'),
              Type.Literal('cluster_posts_results'),
              Type.Literal('contexts'),
              Type.Literal('contexts'),
              Type.Literal('contexts'),
              Type.Literal('contexts'),
              Type.Literal('disclaimer'),
              Type.Literal('hook'),
              Type.Literal('id'),
              Type.Literal('keywords'),
              Type.Literal('name'),
              Type.Literal('summary'),
              Type.Literal('updated_at'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a News object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/notes', tbValidator('json', CreateCommunityNotesRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/2/notes/evaluate', tbValidator('json', EvaluateCommunityNotesRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/notes/search/notes_written',
    tbValidator(
      'query',
      Type.Object({
        test_mode: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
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
        pagination_token: Type.Optional(Type.String()),
        'note.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('id'),
              Type.Literal('info'),
              Type.Literal('scoring_status'),
              Type.Literal('status'),
              Type.Literal('test_result'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Note object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/notes/search/posts_eligible_for_notes',
    tbValidator(
      'query',
      Type.Object({
        test_mode: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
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
        pagination_token: Type.Optional(Type.String()),
        post_selection: Type.Optional(Type.String()),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article.cover_media'),
              Type.Literal('article.media_entities'),
              Type.Literal('attachments.media_keys'),
              Type.Literal('attachments.media_source_tweet'),
              Type.Literal('attachments.poll_ids'),
              Type.Literal('author_id'),
              Type.Literal('edit_history_post_ids'),
              Type.Literal('entities.mentions.username'),
              Type.Literal('geo.place_id'),
              Type.Literal('in_reply_to_user_id'),
              Type.Literal('referenced_posts'),
              Type.Literal('username'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        'media.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alt_text'),
              Type.Literal('duration_ms'),
              Type.Literal('height'),
              Type.Literal('media_key'),
              Type.Literal('non_public_metrics'),
              Type.Literal('organic_metrics'),
              Type.Literal('preview_image_url'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('revenue'),
              Type.Literal('type'),
              Type.Literal('url'),
              Type.Literal('variants'),
              Type.Literal('width'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Media object.',
            },
          ),
        ),
        'poll.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('duration_minutes'),
              Type.Literal('end_datetime'),
              Type.Literal('id'),
              Type.Literal('options'),
              Type.Literal('voting_status'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Poll object.',
            },
          ),
        ),
        'place.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('contained_within'),
              Type.Literal('country'),
              Type.Literal('country_code'),
              Type.Literal('full_name'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('name'),
              Type.Literal('place_type'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Place object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/2/notes/:id', tbValidator('param', Type.Object({ id: NoteIdSchema })), (c) => { throw new Error('Not implemented') })
  .get('/2/openapi.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/2/posts/drafts',
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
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
        pagination_token: Type.Optional(Type.String({ pattern: '^[0-9]{1,19}$' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/posts/drafts', tbValidator('json', CreatePostDraftRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/2/posts/drafts/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/2/region', (c) => { throw new Error('Not implemented') })
  .get('/2/sources', (c) => { throw new Error('Not implemented') })
  .post('/2/sources', tbValidator('json', CreateSourceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/2/sources/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/2/sources/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', UpdateSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/2/sources/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/sources/:id/stream_key',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces',
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Array(Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }), {
          minItems: 1,
          maxItems: 100,
        }),
        'space.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('created_at'),
              Type.Literal('ended_at'),
              Type.Literal('id'),
              Type.Literal('is_ticketed'),
              Type.Literal('lang'),
              Type.Literal('participant_count'),
              Type.Literal('scheduled_start'),
              Type.Literal('started_at'),
              Type.Literal('state'),
              Type.Literal('subscriber_count'),
              Type.Literal('title'),
              Type.Literal('updated_at'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Space object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('creator_id'),
              Type.Literal('host_ids'),
              Type.Literal('invited_user_ids'),
              Type.Literal('speaker_ids'),
              Type.Literal('topic_ids'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        'topic.fields': Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('description'), Type.Literal('id'), Type.Literal('name')]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Topic object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/by/creator_ids',
    tbValidator(
      'query',
      Type.Object({
        user_ids: Type.Array(Type.String({ pattern: '^[0-9]{1,19}$' }), {
          minItems: 1,
          maxItems: 100,
        }),
        'space.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('created_at'),
              Type.Literal('ended_at'),
              Type.Literal('id'),
              Type.Literal('is_ticketed'),
              Type.Literal('lang'),
              Type.Literal('participant_count'),
              Type.Literal('scheduled_start'),
              Type.Literal('started_at'),
              Type.Literal('state'),
              Type.Literal('subscriber_count'),
              Type.Literal('title'),
              Type.Literal('updated_at'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Space object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('creator_id'),
              Type.Literal('host_ids'),
              Type.Literal('invited_user_ids'),
              Type.Literal('speaker_ids'),
              Type.Literal('topic_ids'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        'topic.fields': Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('description'), Type.Literal('id'), Type.Literal('name')]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Topic object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/search',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String({ minLength: 1, maxLength: 2048 }),
        state: Type.Optional(
          Type.Union([Type.Literal('live'), Type.Literal('scheduled'), Type.Literal('all')], {
            default: 'all',
          }),
        ),
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
        'space.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('created_at'),
              Type.Literal('ended_at'),
              Type.Literal('id'),
              Type.Literal('is_ticketed'),
              Type.Literal('lang'),
              Type.Literal('participant_count'),
              Type.Literal('scheduled_start'),
              Type.Literal('started_at'),
              Type.Literal('state'),
              Type.Literal('subscriber_count'),
              Type.Literal('title'),
              Type.Literal('updated_at'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Space object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('creator_id'),
              Type.Literal('host_ids'),
              Type.Literal('invited_user_ids'),
              Type.Literal('speaker_ids'),
              Type.Literal('topic_ids'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        'topic.fields': Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('description'), Type.Literal('id'), Type.Literal('name')]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Topic object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/:id',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }) })),
    tbValidator(
      'query',
      Type.Object({
        'space.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('created_at'),
              Type.Literal('ended_at'),
              Type.Literal('id'),
              Type.Literal('is_ticketed'),
              Type.Literal('lang'),
              Type.Literal('participant_count'),
              Type.Literal('scheduled_start'),
              Type.Literal('started_at'),
              Type.Literal('state'),
              Type.Literal('subscriber_count'),
              Type.Literal('title'),
              Type.Literal('updated_at'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Space object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('creator_id'),
              Type.Literal('host_ids'),
              Type.Literal('invited_user_ids'),
              Type.Literal('speaker_ids'),
              Type.Literal('topic_ids'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        'topic.fields': Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('description'), Type.Literal('id'), Type.Literal('name')]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Topic object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/:id/buyers',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }) })),
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
        pagination_token: Type.Optional(Type.String({ minLength: 16 })),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('affiliation'),
              Type.Literal('most_recent_post_id'),
              Type.Literal('pinned_post_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/:id/tweets',
    tbValidator('param', Type.Object({ id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }) })),
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
        pagination_token: Type.Optional(Type.String()),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article.cover_media'),
              Type.Literal('article.media_entities'),
              Type.Literal('attachments.media_keys'),
              Type.Literal('attachments.media_source_tweet'),
              Type.Literal('attachments.poll_ids'),
              Type.Literal('author_id'),
              Type.Literal('edit_history_post_ids'),
              Type.Literal('entities.mentions.username'),
              Type.Literal('geo.place_id'),
              Type.Literal('in_reply_to_user_id'),
              Type.Literal('referenced_posts'),
              Type.Literal('username'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        'media.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alt_text'),
              Type.Literal('duration_ms'),
              Type.Literal('height'),
              Type.Literal('media_key'),
              Type.Literal('non_public_metrics'),
              Type.Literal('organic_metrics'),
              Type.Literal('preview_image_url'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('revenue'),
              Type.Literal('type'),
              Type.Literal('url'),
              Type.Literal('variants'),
              Type.Literal('width'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Media object.',
            },
          ),
        ),
        'poll.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('duration_minutes'),
              Type.Literal('end_datetime'),
              Type.Literal('id'),
              Type.Literal('options'),
              Type.Literal('voting_status'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Poll object.',
            },
          ),
        ),
        'place.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('contained_within'),
              Type.Literal('country'),
              Type.Literal('country_code'),
              Type.Literal('full_name'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('name'),
              Type.Literal('place_type'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Place object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/trends/by/woeid/:woeid',
    tbValidator(
      'param',
      Type.Object({
        woeid: Codec(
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
    tbValidator(
      'query',
      Type.Object({
        max_trends: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'trend.fields': Type.Optional(
          Type.Array(Type.Union([Type.Literal('trend_name'), Type.Literal('tweet_count')]), {
            minItems: 1,
            uniqueItems: true,
            description: 'The fields available for a Trend object.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/trends/locations',
    tbValidator(
      'query',
      Type.Object({
        'trend_location.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('country'),
              Type.Literal('country_code'),
              Type.Literal('name'),
              Type.Literal('parent_id'),
              Type.Literal('place_type'),
              Type.Literal('woeid'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a TrendLocation object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets',
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Array(PostIdSchema, { minItems: 1, maxItems: 100 }),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article.cover_media'),
              Type.Literal('article.media_entities'),
              Type.Literal('attachments.media_keys'),
              Type.Literal('attachments.media_source_tweet'),
              Type.Literal('attachments.poll_ids'),
              Type.Literal('author_id'),
              Type.Literal('edit_history_post_ids'),
              Type.Literal('entities.mentions.username'),
              Type.Literal('geo.place_id'),
              Type.Literal('in_reply_to_user_id'),
              Type.Literal('referenced_posts'),
              Type.Literal('username'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        'media.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alt_text'),
              Type.Literal('duration_ms'),
              Type.Literal('height'),
              Type.Literal('media_key'),
              Type.Literal('non_public_metrics'),
              Type.Literal('organic_metrics'),
              Type.Literal('preview_image_url'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('revenue'),
              Type.Literal('type'),
              Type.Literal('url'),
              Type.Literal('variants'),
              Type.Literal('width'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Media object.',
            },
          ),
        ),
        'poll.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('duration_minutes'),
              Type.Literal('end_datetime'),
              Type.Literal('id'),
              Type.Literal('options'),
              Type.Literal('voting_status'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Poll object.',
            },
          ),
        ),
        'place.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('contained_within'),
              Type.Literal('country'),
              Type.Literal('country_code'),
              Type.Literal('full_name'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('name'),
              Type.Literal('place_type'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Place object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/tweets', tbValidator('json', CreatePostsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/tweets/analytics',
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Array(AnalyticsIdSchema, { minItems: 1, maxItems: 100 }),
        start_time: Type.String({ format: 'date-time' }),
        end_time: Type.String({ format: 'date-time' }),
        granularity: Type.Optional(
          Type.Union(
            [
              Type.Literal('hourly'),
              Type.Literal('weekly'),
              Type.Literal('daily'),
              Type.Literal('total'),
            ],
            { default: 'total' },
          ),
        ),
        'analytics.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('app_install_attempts'),
              Type.Literal('app_opens'),
              Type.Literal('bookmarks'),
              Type.Literal('detail_expands'),
              Type.Literal('email_tweet'),
              Type.Literal('engagements'),
              Type.Literal('follows'),
              Type.Literal('hashtag_clicks'),
              Type.Literal('id'),
              Type.Literal('impressions'),
              Type.Literal('likes'),
              Type.Literal('media_views'),
              Type.Literal('permalink_clicks'),
              Type.Literal('quote_tweets'),
              Type.Literal('replies'),
              Type.Literal('retweets'),
              Type.Literal('shares'),
              Type.Literal('timestamp'),
              Type.Literal('timestamped_metrics'),
              Type.Literal('unfollows'),
              Type.Literal('unlikes'),
              Type.Literal('url_clicks'),
              Type.Literal('user_profile_clicks'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Analytics object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/compliance/stream',
    tbValidator(
      'query',
      Type.Object({
        backfill_minutes: Type.Optional(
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
              (value) => Number(value) <= 5,
              () => 'must be <= 5',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        partition: Codec(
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
            (value) => Number(value) <= 4,
            () => 'must be <= 4',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        start_time: Type.Optional(Type.String({ format: 'date-time' })),
        end_time: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/counts/all',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String({ minLength: 1, maxLength: 4096 }),
        start_time: Type.Optional(Type.String({ format: 'date-time' })),
        end_time: Type.Optional(Type.String({ format: 'date-time' })),
        since_id: Type.Optional(Type.String({ pattern: '^[0-9]{1,19}$' })),
        until_id: Type.Optional(Type.String({ pattern: '^[0-9]{1,19}$' })),
        next_token: Type.Optional(Type.String({ minLength: 1 })),
        pagination_token: Type.Optional(Type.String({ minLength: 1 })),
        granularity: Type.Optional(
          Type.Union([Type.Literal('minute'), Type.Literal('hour'), Type.Literal('day')], {
            default: 'hour',
          }),
        ),
        'search_count.fields': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/counts/recent',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String({ minLength: 1, maxLength: 4096 }),
        start_time: Type.Optional(Type.String({ format: 'date-time' })),
        end_time: Type.Optional(Type.String({ format: 'date-time' })),
        since_id: Type.Optional(Type.String({ pattern: '^[0-9]{1,19}$' })),
        until_id: Type.Optional(Type.String({ pattern: '^[0-9]{1,19}$' })),
        next_token: Type.Optional(Type.String({ minLength: 1 })),
        pagination_token: Type.Optional(Type.String({ minLength: 1 })),
        granularity: Type.Optional(
          Type.Union([Type.Literal('minute'), Type.Literal('hour'), Type.Literal('day')], {
            default: 'hour',
          }),
        ),
        'search_count.fields': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/firehose/stream',
    tbValidator(
      'query',
      Type.Object({
        backfill_minutes: Type.Optional(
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
              (value) => Number(value) <= 5,
              () => 'must be <= 5',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'tweet.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('attachments'),
              Type.Literal('author_id'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('edit_history_tweet_ids'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('in_reply_to_user_id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('note_tweet'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('referenced_tweets'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article.cover_media'),
              Type.Literal('article.media_entities'),
              Type.Literal('attachments.media_keys'),
              Type.Literal('attachments.media_source_tweet'),
              Type.Literal('attachments.poll_ids'),
              Type.Literal('author_id'),
              Type.Literal('edit_history_tweet_ids'),
              Type.Literal('entities.mentions.username'),
              Type.Literal('geo.place_id'),
              Type.Literal('in_reply_to_user_id'),
              Type.Literal('entities.note.mentions.username'),
              Type.Literal('referenced_tweets.id'),
              Type.Literal('referenced_tweets.id.attachments.media_keys'),
              Type.Literal('referenced_tweets.id.author_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'media.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alt_text'),
              Type.Literal('duration_ms'),
              Type.Literal('height'),
              Type.Literal('media_key'),
              Type.Literal('non_public_metrics'),
              Type.Literal('organic_metrics'),
              Type.Literal('preview_image_url'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('type'),
              Type.Literal('url'),
              Type.Literal('variants'),
              Type.Literal('width'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'poll.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('duration_minutes'),
              Type.Literal('end_datetime'),
              Type.Literal('id'),
              Type.Literal('options'),
              Type.Literal('voting_status'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('affiliation'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('most_recent_tweet_id'),
              Type.Literal('name'),
              Type.Literal('parody'),
              Type.Literal('pinned_tweet_id'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'place.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('contained_within'),
              Type.Literal('country'),
              Type.Literal('country_code'),
              Type.Literal('full_name'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('name'),
              Type.Literal('place_type'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        partition: Codec(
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
            (value) => Number(value) <= 20,
            () => 'must be <= 20',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        start_time: Type.Optional(Type.String({ format: 'date-time' })),
        end_time: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/firehose/stream/lang/en',
    tbValidator(
      'query',
      Type.Object({
        backfill_minutes: Type.Optional(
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
              (value) => Number(value) <= 5,
              () => 'must be <= 5',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'tweet.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('attachments'),
              Type.Literal('author_id'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('edit_history_tweet_ids'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('in_reply_to_user_id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('note_tweet'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('referenced_tweets'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article.cover_media'),
              Type.Literal('article.media_entities'),
              Type.Literal('attachments.media_keys'),
              Type.Literal('attachments.media_source_tweet'),
              Type.Literal('attachments.poll_ids'),
              Type.Literal('author_id'),
              Type.Literal('edit_history_tweet_ids'),
              Type.Literal('entities.mentions.username'),
              Type.Literal('geo.place_id'),
              Type.Literal('in_reply_to_user_id'),
              Type.Literal('entities.note.mentions.username'),
              Type.Literal('referenced_tweets.id'),
              Type.Literal('referenced_tweets.id.attachments.media_keys'),
              Type.Literal('referenced_tweets.id.author_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'media.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alt_text'),
              Type.Literal('duration_ms'),
              Type.Literal('height'),
              Type.Literal('media_key'),
              Type.Literal('non_public_metrics'),
              Type.Literal('organic_metrics'),
              Type.Literal('preview_image_url'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('type'),
              Type.Literal('url'),
              Type.Literal('variants'),
              Type.Literal('width'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'poll.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('duration_minutes'),
              Type.Literal('end_datetime'),
              Type.Literal('id'),
              Type.Literal('options'),
              Type.Literal('voting_status'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('affiliation'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('most_recent_tweet_id'),
              Type.Literal('name'),
              Type.Literal('parody'),
              Type.Literal('pinned_tweet_id'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'place.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('contained_within'),
              Type.Literal('country'),
              Type.Literal('country_code'),
              Type.Literal('full_name'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('name'),
              Type.Literal('place_type'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        partition: Codec(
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
            (value) => Number(value) <= 8,
            () => 'must be <= 8',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        start_time: Type.Optional(Type.String({ format: 'date-time' })),
        end_time: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/firehose/stream/lang/ja',
    tbValidator(
      'query',
      Type.Object({
        backfill_minutes: Type.Optional(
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
              (value) => Number(value) <= 5,
              () => 'must be <= 5',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'tweet.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('attachments'),
              Type.Literal('author_id'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('edit_history_tweet_ids'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('in_reply_to_user_id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('note_tweet'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('referenced_tweets'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article.cover_media'),
              Type.Literal('article.media_entities'),
              Type.Literal('attachments.media_keys'),
              Type.Literal('attachments.media_source_tweet'),
              Type.Literal('attachments.poll_ids'),
              Type.Literal('author_id'),
              Type.Literal('edit_history_tweet_ids'),
              Type.Literal('entities.mentions.username'),
              Type.Literal('geo.place_id'),
              Type.Literal('in_reply_to_user_id'),
              Type.Literal('entities.note.mentions.username'),
              Type.Literal('referenced_tweets.id'),
              Type.Literal('referenced_tweets.id.attachments.media_keys'),
              Type.Literal('referenced_tweets.id.author_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'media.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alt_text'),
              Type.Literal('duration_ms'),
              Type.Literal('height'),
              Type.Literal('media_key'),
              Type.Literal('non_public_metrics'),
              Type.Literal('organic_metrics'),
              Type.Literal('preview_image_url'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('type'),
              Type.Literal('url'),
              Type.Literal('variants'),
              Type.Literal('width'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'poll.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('duration_minutes'),
              Type.Literal('end_datetime'),
              Type.Literal('id'),
              Type.Literal('options'),
              Type.Literal('voting_status'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('affiliation'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('most_recent_tweet_id'),
              Type.Literal('name'),
              Type.Literal('parody'),
              Type.Literal('pinned_tweet_id'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'place.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('contained_within'),
              Type.Literal('country'),
              Type.Literal('country_code'),
              Type.Literal('full_name'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('name'),
              Type.Literal('place_type'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        partition: Codec(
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
            (value) => Number(value) <= 2,
            () => 'must be <= 2',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        start_time: Type.Optional(Type.String({ format: 'date-time' })),
        end_time: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/firehose/stream/lang/ko',
    tbValidator(
      'query',
      Type.Object({
        backfill_minutes: Type.Optional(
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
              (value) => Number(value) <= 5,
              () => 'must be <= 5',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'tweet.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('attachments'),
              Type.Literal('author_id'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('edit_history_tweet_ids'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('in_reply_to_user_id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('note_tweet'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('referenced_tweets'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article.cover_media'),
              Type.Literal('article.media_entities'),
              Type.Literal('attachments.media_keys'),
              Type.Literal('attachments.media_source_tweet'),
              Type.Literal('attachments.poll_ids'),
              Type.Literal('author_id'),
              Type.Literal('edit_history_tweet_ids'),
              Type.Literal('entities.mentions.username'),
              Type.Literal('geo.place_id'),
              Type.Literal('in_reply_to_user_id'),
              Type.Literal('entities.note.mentions.username'),
              Type.Literal('referenced_tweets.id'),
              Type.Literal('referenced_tweets.id.attachments.media_keys'),
              Type.Literal('referenced_tweets.id.author_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'media.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alt_text'),
              Type.Literal('duration_ms'),
              Type.Literal('height'),
              Type.Literal('media_key'),
              Type.Literal('non_public_metrics'),
              Type.Literal('organic_metrics'),
              Type.Literal('preview_image_url'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('type'),
              Type.Literal('url'),
              Type.Literal('variants'),
              Type.Literal('width'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'poll.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('duration_minutes'),
              Type.Literal('end_datetime'),
              Type.Literal('id'),
              Type.Literal('options'),
              Type.Literal('voting_status'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('affiliation'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('most_recent_tweet_id'),
              Type.Literal('name'),
              Type.Literal('parody'),
              Type.Literal('pinned_tweet_id'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'place.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('contained_within'),
              Type.Literal('country'),
              Type.Literal('country_code'),
              Type.Literal('full_name'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('name'),
              Type.Literal('place_type'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        partition: Codec(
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
            (value) => Number(value) <= 2,
            () => 'must be <= 2',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        start_time: Type.Optional(Type.String({ format: 'date-time' })),
        end_time: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/firehose/stream/lang/pt',
    tbValidator(
      'query',
      Type.Object({
        backfill_minutes: Type.Optional(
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
              (value) => Number(value) <= 5,
              () => 'must be <= 5',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'tweet.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('attachments'),
              Type.Literal('author_id'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('edit_history_tweet_ids'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('in_reply_to_user_id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('note_tweet'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('referenced_tweets'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article.cover_media'),
              Type.Literal('article.media_entities'),
              Type.Literal('attachments.media_keys'),
              Type.Literal('attachments.media_source_tweet'),
              Type.Literal('attachments.poll_ids'),
              Type.Literal('author_id'),
              Type.Literal('edit_history_tweet_ids'),
              Type.Literal('entities.mentions.username'),
              Type.Literal('geo.place_id'),
              Type.Literal('in_reply_to_user_id'),
              Type.Literal('entities.note.mentions.username'),
              Type.Literal('referenced_tweets.id'),
              Type.Literal('referenced_tweets.id.attachments.media_keys'),
              Type.Literal('referenced_tweets.id.author_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'media.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alt_text'),
              Type.Literal('duration_ms'),
              Type.Literal('height'),
              Type.Literal('media_key'),
              Type.Literal('non_public_metrics'),
              Type.Literal('organic_metrics'),
              Type.Literal('preview_image_url'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('type'),
              Type.Literal('url'),
              Type.Literal('variants'),
              Type.Literal('width'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'poll.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('duration_minutes'),
              Type.Literal('end_datetime'),
              Type.Literal('id'),
              Type.Literal('options'),
              Type.Literal('voting_status'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('affiliation'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('most_recent_tweet_id'),
              Type.Literal('name'),
              Type.Literal('parody'),
              Type.Literal('pinned_tweet_id'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'place.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('contained_within'),
              Type.Literal('country'),
              Type.Literal('country_code'),
              Type.Literal('full_name'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('name'),
              Type.Literal('place_type'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        partition: Codec(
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
            (value) => Number(value) <= 2,
            () => 'must be <= 2',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        start_time: Type.Optional(Type.String({ format: 'date-time' })),
        end_time: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/label/stream',
    tbValidator(
      'query',
      Type.Object({
        backfill_minutes: Type.Optional(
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
              (value) => Number(value) <= 5,
              () => 'must be <= 5',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start_time: Type.Optional(Type.String({ format: 'date-time' })),
        end_time: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/sample/stream',
    tbValidator(
      'query',
      Type.Object({
        backfill_minutes: Type.Optional(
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
              (value) => Number(value) <= 5,
              () => 'must be <= 5',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'tweet.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('attachments'),
              Type.Literal('author_id'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('edit_history_tweet_ids'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('in_reply_to_user_id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('note_tweet'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('referenced_tweets'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article.cover_media'),
              Type.Literal('article.media_entities'),
              Type.Literal('attachments.media_keys'),
              Type.Literal('attachments.media_source_tweet'),
              Type.Literal('attachments.poll_ids'),
              Type.Literal('author_id'),
              Type.Literal('edit_history_tweet_ids'),
              Type.Literal('entities.mentions.username'),
              Type.Literal('geo.place_id'),
              Type.Literal('in_reply_to_user_id'),
              Type.Literal('entities.note.mentions.username'),
              Type.Literal('referenced_tweets.id'),
              Type.Literal('referenced_tweets.id.attachments.media_keys'),
              Type.Literal('referenced_tweets.id.author_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'media.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alt_text'),
              Type.Literal('duration_ms'),
              Type.Literal('height'),
              Type.Literal('media_key'),
              Type.Literal('non_public_metrics'),
              Type.Literal('organic_metrics'),
              Type.Literal('preview_image_url'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('type'),
              Type.Literal('url'),
              Type.Literal('variants'),
              Type.Literal('width'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'poll.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('duration_minutes'),
              Type.Literal('end_datetime'),
              Type.Literal('id'),
              Type.Literal('options'),
              Type.Literal('voting_status'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('affiliation'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('most_recent_tweet_id'),
              Type.Literal('name'),
              Type.Literal('parody'),
              Type.Literal('pinned_tweet_id'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'place.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('contained_within'),
              Type.Literal('country'),
              Type.Literal('country_code'),
              Type.Literal('full_name'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('name'),
              Type.Literal('place_type'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/sample10/stream',
    tbValidator(
      'query',
      Type.Object({
        backfill_minutes: Type.Optional(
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
              (value) => Number(value) <= 5,
              () => 'must be <= 5',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'tweet.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('attachments'),
              Type.Literal('author_id'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('edit_history_tweet_ids'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('in_reply_to_user_id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('note_tweet'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('referenced_tweets'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article.cover_media'),
              Type.Literal('article.media_entities'),
              Type.Literal('attachments.media_keys'),
              Type.Literal('attachments.media_source_tweet'),
              Type.Literal('attachments.poll_ids'),
              Type.Literal('author_id'),
              Type.Literal('edit_history_tweet_ids'),
              Type.Literal('entities.mentions.username'),
              Type.Literal('geo.place_id'),
              Type.Literal('in_reply_to_user_id'),
              Type.Literal('entities.note.mentions.username'),
              Type.Literal('referenced_tweets.id'),
              Type.Literal('referenced_tweets.id.attachments.media_keys'),
              Type.Literal('referenced_tweets.id.author_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'media.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alt_text'),
              Type.Literal('duration_ms'),
              Type.Literal('height'),
              Type.Literal('media_key'),
              Type.Literal('non_public_metrics'),
              Type.Literal('organic_metrics'),
              Type.Literal('preview_image_url'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('type'),
              Type.Literal('url'),
              Type.Literal('variants'),
              Type.Literal('width'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'poll.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('duration_minutes'),
              Type.Literal('end_datetime'),
              Type.Literal('id'),
              Type.Literal('options'),
              Type.Literal('voting_status'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('affiliation'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('most_recent_tweet_id'),
              Type.Literal('name'),
              Type.Literal('parody'),
              Type.Literal('pinned_tweet_id'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'place.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('contained_within'),
              Type.Literal('country'),
              Type.Literal('country_code'),
              Type.Literal('full_name'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('name'),
              Type.Literal('place_type'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        partition: Codec(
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
            (value) => Number(value) <= 2,
            () => 'must be <= 2',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        start_time: Type.Optional(Type.String({ format: 'date-time' })),
        end_time: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/all',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String({ minLength: 1, maxLength: 4096 }),
        start_time: Type.Optional(Type.String({ format: 'date-time' })),
        end_time: Type.Optional(Type.String({ format: 'date-time' })),
        since_id: Type.Optional(Type.String({ pattern: '^[0-9]{1,19}$' })),
        until_id: Type.Optional(Type.String({ pattern: '^[0-9]{1,19}$' })),
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 10,
                () => 'must be >= 10',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        next_token: Type.Optional(Type.String({ minLength: 1 })),
        pagination_token: Type.Optional(Type.String({ minLength: 1 })),
        sort_order: Type.Optional(Type.Union([Type.Literal('recency'), Type.Literal('relevancy')])),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article.cover_media'),
              Type.Literal('article.media_entities'),
              Type.Literal('attachments.media_keys'),
              Type.Literal('attachments.media_source_tweet'),
              Type.Literal('attachments.poll_ids'),
              Type.Literal('author_id'),
              Type.Literal('edit_history_post_ids'),
              Type.Literal('entities.mentions.username'),
              Type.Literal('geo.place_id'),
              Type.Literal('in_reply_to_user_id'),
              Type.Literal('referenced_posts'),
              Type.Literal('username'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        'media.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alt_text'),
              Type.Literal('duration_ms'),
              Type.Literal('height'),
              Type.Literal('media_key'),
              Type.Literal('non_public_metrics'),
              Type.Literal('organic_metrics'),
              Type.Literal('preview_image_url'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('revenue'),
              Type.Literal('type'),
              Type.Literal('url'),
              Type.Literal('variants'),
              Type.Literal('width'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Media object.',
            },
          ),
        ),
        'poll.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('duration_minutes'),
              Type.Literal('end_datetime'),
              Type.Literal('id'),
              Type.Literal('options'),
              Type.Literal('voting_status'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Poll object.',
            },
          ),
        ),
        'place.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('contained_within'),
              Type.Literal('country'),
              Type.Literal('country_code'),
              Type.Literal('full_name'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('name'),
              Type.Literal('place_type'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Place object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/recent',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String({ minLength: 1, maxLength: 4096 }),
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 10,
                () => 'must be >= 10',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        next_token: Type.Optional(Type.String({ minLength: 1 })),
        pagination_token: Type.Optional(Type.String({ minLength: 1 })),
        start_time: Type.Optional(Type.String({ format: 'date-time' })),
        end_time: Type.Optional(Type.String({ format: 'date-time' })),
        since_id: Type.Optional(Type.String({ pattern: '^[0-9]{1,19}$' })),
        until_id: Type.Optional(Type.String({ pattern: '^[0-9]{1,19}$' })),
        sort_order: Type.Optional(Type.Union([Type.Literal('recency'), Type.Literal('relevancy')])),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article.cover_media'),
              Type.Literal('article.media_entities'),
              Type.Literal('attachments.media_keys'),
              Type.Literal('attachments.media_source_tweet'),
              Type.Literal('attachments.poll_ids'),
              Type.Literal('author_id'),
              Type.Literal('edit_history_post_ids'),
              Type.Literal('entities.mentions.username'),
              Type.Literal('geo.place_id'),
              Type.Literal('in_reply_to_user_id'),
              Type.Literal('referenced_posts'),
              Type.Literal('username'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        'media.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alt_text'),
              Type.Literal('duration_ms'),
              Type.Literal('height'),
              Type.Literal('media_key'),
              Type.Literal('non_public_metrics'),
              Type.Literal('organic_metrics'),
              Type.Literal('preview_image_url'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('revenue'),
              Type.Literal('type'),
              Type.Literal('url'),
              Type.Literal('variants'),
              Type.Literal('width'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Media object.',
            },
          ),
        ),
        'poll.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('duration_minutes'),
              Type.Literal('end_datetime'),
              Type.Literal('id'),
              Type.Literal('options'),
              Type.Literal('voting_status'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Poll object.',
            },
          ),
        ),
        'place.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('contained_within'),
              Type.Literal('country'),
              Type.Literal('country_code'),
              Type.Literal('full_name'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('name'),
              Type.Literal('place_type'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Place object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/stream',
    tbValidator(
      'query',
      Type.Object({
        backfill_minutes: Type.Optional(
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
              (value) => Number(value) <= 5,
              () => 'must be <= 5',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        start_time: Type.Optional(Type.String({ format: 'date-time' })),
        end_time: Type.Optional(Type.String({ format: 'date-time' })),
        'tweet.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('attachments'),
              Type.Literal('author_id'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('edit_history_tweet_ids'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('in_reply_to_user_id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('note_tweet'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('referenced_tweets'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article.cover_media'),
              Type.Literal('article.media_entities'),
              Type.Literal('attachments.media_keys'),
              Type.Literal('attachments.media_source_tweet'),
              Type.Literal('attachments.poll_ids'),
              Type.Literal('author_id'),
              Type.Literal('edit_history_tweet_ids'),
              Type.Literal('entities.mentions.username'),
              Type.Literal('geo.place_id'),
              Type.Literal('in_reply_to_user_id'),
              Type.Literal('entities.note.mentions.username'),
              Type.Literal('referenced_tweets.id'),
              Type.Literal('referenced_tweets.id.attachments.media_keys'),
              Type.Literal('referenced_tweets.id.author_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'media.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alt_text'),
              Type.Literal('duration_ms'),
              Type.Literal('height'),
              Type.Literal('media_key'),
              Type.Literal('non_public_metrics'),
              Type.Literal('organic_metrics'),
              Type.Literal('preview_image_url'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('type'),
              Type.Literal('url'),
              Type.Literal('variants'),
              Type.Literal('width'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'poll.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('duration_minutes'),
              Type.Literal('end_datetime'),
              Type.Literal('id'),
              Type.Literal('options'),
              Type.Literal('voting_status'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('affiliation'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('most_recent_tweet_id'),
              Type.Literal('name'),
              Type.Literal('parody'),
              Type.Literal('pinned_tweet_id'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'place.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('contained_within'),
              Type.Literal('country'),
              Type.Literal('country_code'),
              Type.Literal('full_name'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('name'),
              Type.Literal('place_type'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/stream/rules',
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Optional(
          Type.Array(Type.String({ pattern: '^[0-9]{1,19}$' }), { maxItems: 1000 }),
        ),
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pagination_token: Type.Optional(Type.String({ minLength: 16, maxLength: 16 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/tweets/search/stream/rules',
    tbValidator(
      'query',
      Type.Object({
        dry_run: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        delete_all: Type.Optional(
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
    tbValidator('json', UpdateRulesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/stream/rules/counts',
    tbValidator('query', Type.Object({ 'rules_count.fields': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/2/tweets/search/webhooks', (c) => { throw new Error('Not implemented') })
  .post(
    '/2/tweets/search/webhooks/:webhook_id',
    tbValidator('param', Type.Object({ webhook_id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/tweets/search/webhooks/:webhook_id',
    tbValidator('param', Type.Object({ webhook_id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/:id',
    tbValidator('param', Type.Object({ id: PostIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article.cover_media'),
              Type.Literal('article.media_entities'),
              Type.Literal('attachments.media_keys'),
              Type.Literal('attachments.media_source_tweet'),
              Type.Literal('attachments.poll_ids'),
              Type.Literal('author_id'),
              Type.Literal('edit_history_post_ids'),
              Type.Literal('entities.mentions.username'),
              Type.Literal('geo.place_id'),
              Type.Literal('in_reply_to_user_id'),
              Type.Literal('referenced_posts'),
              Type.Literal('username'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        'media.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alt_text'),
              Type.Literal('duration_ms'),
              Type.Literal('height'),
              Type.Literal('media_key'),
              Type.Literal('non_public_metrics'),
              Type.Literal('organic_metrics'),
              Type.Literal('preview_image_url'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('revenue'),
              Type.Literal('type'),
              Type.Literal('url'),
              Type.Literal('variants'),
              Type.Literal('width'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Media object.',
            },
          ),
        ),
        'poll.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('duration_minutes'),
              Type.Literal('end_datetime'),
              Type.Literal('id'),
              Type.Literal('options'),
              Type.Literal('voting_status'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Poll object.',
            },
          ),
        ),
        'place.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('contained_within'),
              Type.Literal('country'),
              Type.Literal('country_code'),
              Type.Literal('full_name'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('name'),
              Type.Literal('place_type'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Place object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/2/tweets/:id', tbValidator('param', Type.Object({ id: PostIdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/tweets/:id/liking_users',
    tbValidator('param', Type.Object({ id: PostIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
        pagination_token: Type.Optional(Type.String({ minLength: 1 })),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('affiliation'),
              Type.Literal('most_recent_post_id'),
              Type.Literal('pinned_post_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/:id/quote_tweets',
    tbValidator('param', Type.Object({ id: PostIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 10,
                () => 'must be >= 10',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pagination_token: Type.Optional(Type.String({ minLength: 1 })),
        exclude: Type.Optional(
          Type.Array(Type.Union([Type.Literal('replies'), Type.Literal('retweets')]), {
            minItems: 1,
            uniqueItems: true,
          }),
        ),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article.cover_media'),
              Type.Literal('article.media_entities'),
              Type.Literal('attachments.media_keys'),
              Type.Literal('attachments.media_source_tweet'),
              Type.Literal('attachments.poll_ids'),
              Type.Literal('author_id'),
              Type.Literal('edit_history_post_ids'),
              Type.Literal('entities.mentions.username'),
              Type.Literal('geo.place_id'),
              Type.Literal('in_reply_to_user_id'),
              Type.Literal('referenced_posts'),
              Type.Literal('username'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        'media.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alt_text'),
              Type.Literal('duration_ms'),
              Type.Literal('height'),
              Type.Literal('media_key'),
              Type.Literal('non_public_metrics'),
              Type.Literal('organic_metrics'),
              Type.Literal('preview_image_url'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('revenue'),
              Type.Literal('type'),
              Type.Literal('url'),
              Type.Literal('variants'),
              Type.Literal('width'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Media object.',
            },
          ),
        ),
        'poll.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('duration_minutes'),
              Type.Literal('end_datetime'),
              Type.Literal('id'),
              Type.Literal('options'),
              Type.Literal('voting_status'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Poll object.',
            },
          ),
        ),
        'place.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('contained_within'),
              Type.Literal('country'),
              Type.Literal('country_code'),
              Type.Literal('full_name'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('name'),
              Type.Literal('place_type'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Place object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/:id/retweeted_by',
    tbValidator('param', Type.Object({ id: PostIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
        pagination_token: Type.Optional(Type.String({ minLength: 1 })),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('affiliation'),
              Type.Literal('most_recent_post_id'),
              Type.Literal('pinned_post_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/:id/retweets',
    tbValidator('param', Type.Object({ id: PostIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
        pagination_token: Type.Optional(Type.String({ minLength: 1 })),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article.cover_media'),
              Type.Literal('article.media_entities'),
              Type.Literal('attachments.media_keys'),
              Type.Literal('attachments.media_source_tweet'),
              Type.Literal('attachments.poll_ids'),
              Type.Literal('author_id'),
              Type.Literal('edit_history_post_ids'),
              Type.Literal('entities.mentions.username'),
              Type.Literal('geo.place_id'),
              Type.Literal('in_reply_to_user_id'),
              Type.Literal('referenced_posts'),
              Type.Literal('username'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        'media.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alt_text'),
              Type.Literal('duration_ms'),
              Type.Literal('height'),
              Type.Literal('media_key'),
              Type.Literal('non_public_metrics'),
              Type.Literal('organic_metrics'),
              Type.Literal('preview_image_url'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('revenue'),
              Type.Literal('type'),
              Type.Literal('url'),
              Type.Literal('variants'),
              Type.Literal('width'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Media object.',
            },
          ),
        ),
        'poll.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('duration_minutes'),
              Type.Literal('end_datetime'),
              Type.Literal('id'),
              Type.Literal('options'),
              Type.Literal('voting_status'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Poll object.',
            },
          ),
        ),
        'place.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('contained_within'),
              Type.Literal('country'),
              Type.Literal('country_code'),
              Type.Literal('full_name'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('name'),
              Type.Literal('place_type'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Place object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/tweets/:tweet_id/hidden',
    tbValidator('param', Type.Object({ tweet_id: PostIdSchema })),
    tbValidator('json', HidePostsReplyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/2/usage/credits', (c) => { throw new Error('Not implemented') })
  .get(
    '/2/usage/tweets',
    tbValidator(
      'query',
      Type.Object({
        days: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '7' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 90,
              () => 'must be <= 90',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'usage.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('cap_reset_day'),
              Type.Literal('daily_client_app_usage'),
              Type.Literal('daily_project_usage'),
              Type.Literal('project_cap'),
              Type.Literal('project_id'),
              Type.Literal('project_usage'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Usage object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users',
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Array(UserIdSchema, { minItems: 1, maxItems: 100 }),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('affiliation'),
              Type.Literal('most_recent_post_id'),
              Type.Literal('pinned_post_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/by',
    tbValidator(
      'query',
      Type.Object({
        usernames: Type.Array(Type.String({ pattern: '^[A-Za-z0-9_]{1,15}$' }), {
          minItems: 1,
          maxItems: 100,
        }),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('affiliation'),
              Type.Literal('most_recent_post_id'),
              Type.Literal('pinned_post_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/by/username/:username',
    tbValidator(
      'param',
      Type.Object({ username: Type.String({ pattern: '^[A-Za-z0-9_]{1,15}$' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('affiliation'),
              Type.Literal('most_recent_post_id'),
              Type.Literal('pinned_post_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/compliance/stream',
    tbValidator(
      'query',
      Type.Object({
        backfill_minutes: Type.Optional(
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
              (value) => Number(value) <= 5,
              () => 'must be <= 5',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        partition: Codec(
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
            (value) => Number(value) <= 4,
            () => 'must be <= 4',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        start_time: Type.Optional(Type.String({ format: 'date-time' })),
        end_time: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/me',
    tbValidator(
      'query',
      Type.Object({
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('affiliation'),
              Type.Literal('most_recent_post_id'),
              Type.Literal('pinned_post_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/me/followers',
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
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
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pagination_token: Type.Optional(Type.String({ minLength: 16 })),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('affiliation'),
              Type.Literal('most_recent_post_id'),
              Type.Literal('pinned_post_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/me/following',
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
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
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pagination_token: Type.Optional(Type.String({ minLength: 16 })),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('affiliation'),
              Type.Literal('most_recent_post_id'),
              Type.Literal('pinned_post_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/personalized_trends',
    tbValidator(
      'query',
      Type.Object({
        'personalized_trend.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('category'),
              Type.Literal('post_count'),
              Type.Literal('trend_name'),
              Type.Literal('trending_since'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a PersonalizedTrend object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/public_keys',
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Array(PublicKeyIdSchema, { minItems: 1, maxItems: 100 }),
        'public_key.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('identity_public_key_signature'),
              Type.Literal('juicebox_config'),
              Type.Literal('public_key'),
              Type.Literal('public_key_version'),
              Type.Literal('signing_public_key'),
              Type.Literal('user_id'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a PublicKey object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/reposts_of_me',
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
        pagination_token: Type.Optional(Type.String({ minLength: 1 })),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article.cover_media'),
              Type.Literal('article.media_entities'),
              Type.Literal('attachments.media_keys'),
              Type.Literal('attachments.media_source_tweet'),
              Type.Literal('attachments.poll_ids'),
              Type.Literal('author_id'),
              Type.Literal('edit_history_post_ids'),
              Type.Literal('entities.mentions.username'),
              Type.Literal('geo.place_id'),
              Type.Literal('in_reply_to_user_id'),
              Type.Literal('referenced_posts'),
              Type.Literal('username'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        'media.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alt_text'),
              Type.Literal('duration_ms'),
              Type.Literal('height'),
              Type.Literal('media_key'),
              Type.Literal('non_public_metrics'),
              Type.Literal('organic_metrics'),
              Type.Literal('preview_image_url'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('revenue'),
              Type.Literal('type'),
              Type.Literal('url'),
              Type.Literal('variants'),
              Type.Literal('width'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Media object.',
            },
          ),
        ),
        'poll.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('duration_minutes'),
              Type.Literal('end_datetime'),
              Type.Literal('id'),
              Type.Literal('options'),
              Type.Literal('voting_status'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Poll object.',
            },
          ),
        ),
        'place.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('contained_within'),
              Type.Literal('country'),
              Type.Literal('country_code'),
              Type.Literal('full_name'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('name'),
              Type.Literal('place_type'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Place object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/search',
    tbValidator(
      'query',
      Type.Object({
        query: Type.String({ pattern: '^[\\p{L}\\p{M}\\p{N}\\p{Zs}_\'’.@&"-]+$', maxLength: 50 }),
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        next_token: Type.Optional(Type.String({ minLength: 1 })),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('affiliation'),
              Type.Literal('most_recent_post_id'),
              Type.Literal('pinned_post_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id',
    tbValidator('param', Type.Object({ id: UserIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('affiliation'),
              Type.Literal('most_recent_post_id'),
              Type.Literal('pinned_post_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/affiliates',
    tbValidator('param', Type.Object({ id: UserIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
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
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pagination_token: Type.Optional(Type.String()),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('affiliation'),
              Type.Literal('most_recent_post_id'),
              Type.Literal('pinned_post_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/blocking',
    tbValidator('param', Type.Object({ id: UserIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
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
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pagination_token: Type.Optional(Type.String({ minLength: 16 })),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('affiliation'),
              Type.Literal('most_recent_post_id'),
              Type.Literal('pinned_post_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/blocking',
    tbValidator('param', Type.Object({ id: UserIdSchema })),
    tbValidator('json', UsersIdBlockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/bookmarks',
    tbValidator('param', Type.Object({ id: UserIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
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
        pagination_token: Type.Optional(Type.String({ minLength: 1 })),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article.cover_media'),
              Type.Literal('article.media_entities'),
              Type.Literal('attachments.media_keys'),
              Type.Literal('attachments.media_source_tweet'),
              Type.Literal('attachments.poll_ids'),
              Type.Literal('author_id'),
              Type.Literal('edit_history_post_ids'),
              Type.Literal('entities.mentions.username'),
              Type.Literal('geo.place_id'),
              Type.Literal('in_reply_to_user_id'),
              Type.Literal('referenced_posts'),
              Type.Literal('username'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        'media.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alt_text'),
              Type.Literal('duration_ms'),
              Type.Literal('height'),
              Type.Literal('media_key'),
              Type.Literal('non_public_metrics'),
              Type.Literal('organic_metrics'),
              Type.Literal('preview_image_url'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('revenue'),
              Type.Literal('type'),
              Type.Literal('url'),
              Type.Literal('variants'),
              Type.Literal('width'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Media object.',
            },
          ),
        ),
        'poll.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('duration_minutes'),
              Type.Literal('end_datetime'),
              Type.Literal('id'),
              Type.Literal('options'),
              Type.Literal('voting_status'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Poll object.',
            },
          ),
        ),
        'place.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('contained_within'),
              Type.Literal('country'),
              Type.Literal('country_code'),
              Type.Literal('full_name'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('name'),
              Type.Literal('place_type'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Place object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/bookmarks',
    tbValidator('param', Type.Object({ id: UserIdSchema })),
    tbValidator('json', CreateUsersBookmarkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/bookmarks/folders',
    tbValidator('param', Type.Object({ id: UserIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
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
        pagination_token: Type.Optional(Type.String({ minLength: 1 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/bookmarks/folders',
    tbValidator('param', Type.Object({ id: UserIdSchema })),
    tbValidator('json', CreateUsersBookmarkFolderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/bookmarks/folders/:folder_id',
    tbValidator(
      'param',
      Type.Object({ id: UserIdSchema, folder_id: Type.String({ pattern: '^[0-9]{1,19}$' }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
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
        pagination_token: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/bookmarks/:tweet_id',
    tbValidator('param', Type.Object({ id: UserIdSchema, tweet_id: PostIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/broadcasts',
    tbValidator('param', Type.Object({ id: UserIdSchema })),
    tbValidator('query', Type.Object({ pagination_token: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/broadcasts',
    tbValidator('param', Type.Object({ id: UserIdSchema })),
    tbValidator('json', CreateUserBroadcastRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/broadcasts/:broadcast_id',
    tbValidator(
      'param',
      Type.Object({
        id: UserIdSchema,
        broadcast_id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/broadcasts/:broadcast_id',
    tbValidator(
      'param',
      Type.Object({
        id: UserIdSchema,
        broadcast_id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/users/:id/broadcasts/:broadcast_id/state',
    tbValidator(
      'param',
      Type.Object({
        id: UserIdSchema,
        broadcast_id: Type.String({ pattern: '^[a-zA-Z0-9]{1,24}$' }),
      }),
    ),
    tbValidator('json', UpdateUserBroadcastStateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/users/:id/dm/block', tbValidator('param', Type.Object({ id: UserIdSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/2/users/:id/dm/unblock',
    tbValidator('param', Type.Object({ id: UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/followed_lists',
    tbValidator('param', Type.Object({ id: UserIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
        pagination_token: Type.Optional(Type.String()),
        'list.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('follower_count'),
              Type.Literal('id'),
              Type.Literal('member_count'),
              Type.Literal('name'),
              Type.Literal('private'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a List object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(Type.Literal('owner_id'), { minItems: 1, uniqueItems: true }),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/followed_lists',
    tbValidator('param', Type.Object({ id: UserIdSchema })),
    tbValidator('json', FollowListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/followed_lists/:list_id',
    tbValidator('param', Type.Object({ id: UserIdSchema, list_id: ListIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/followers',
    tbValidator('param', Type.Object({ id: UserIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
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
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pagination_token: Type.Optional(Type.String({ minLength: 16 })),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('affiliation'),
              Type.Literal('most_recent_post_id'),
              Type.Literal('pinned_post_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/following',
    tbValidator('param', Type.Object({ id: UserIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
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
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pagination_token: Type.Optional(Type.String({ minLength: 16 })),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('affiliation'),
              Type.Literal('most_recent_post_id'),
              Type.Literal('pinned_post_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/following',
    tbValidator('param', Type.Object({ id: UserIdSchema })),
    tbValidator('json', FollowUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/liked_tweets',
    tbValidator('param', Type.Object({ id: UserIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 5,
                () => 'must be >= 5',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pagination_token: Type.Optional(Type.String({ minLength: 1 })),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article.cover_media'),
              Type.Literal('article.media_entities'),
              Type.Literal('attachments.media_keys'),
              Type.Literal('attachments.media_source_tweet'),
              Type.Literal('attachments.poll_ids'),
              Type.Literal('author_id'),
              Type.Literal('edit_history_post_ids'),
              Type.Literal('entities.mentions.username'),
              Type.Literal('geo.place_id'),
              Type.Literal('in_reply_to_user_id'),
              Type.Literal('referenced_posts'),
              Type.Literal('username'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        'media.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alt_text'),
              Type.Literal('duration_ms'),
              Type.Literal('height'),
              Type.Literal('media_key'),
              Type.Literal('non_public_metrics'),
              Type.Literal('organic_metrics'),
              Type.Literal('preview_image_url'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('revenue'),
              Type.Literal('type'),
              Type.Literal('url'),
              Type.Literal('variants'),
              Type.Literal('width'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Media object.',
            },
          ),
        ),
        'poll.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('duration_minutes'),
              Type.Literal('end_datetime'),
              Type.Literal('id'),
              Type.Literal('options'),
              Type.Literal('voting_status'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Poll object.',
            },
          ),
        ),
        'place.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('contained_within'),
              Type.Literal('country'),
              Type.Literal('country_code'),
              Type.Literal('full_name'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('name'),
              Type.Literal('place_type'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Place object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/likes',
    tbValidator('param', Type.Object({ id: UserIdSchema })),
    tbValidator('json', LikePostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/likes/:tweet_id',
    tbValidator('param', Type.Object({ id: UserIdSchema, tweet_id: PostIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/list_memberships',
    tbValidator('param', Type.Object({ id: UserIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
        pagination_token: Type.Optional(Type.String()),
        'list.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('follower_count'),
              Type.Literal('id'),
              Type.Literal('member_count'),
              Type.Literal('name'),
              Type.Literal('private'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a List object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(Type.Literal('owner_id'), { minItems: 1, uniqueItems: true }),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/mentions',
    tbValidator('param', Type.Object({ id: UserIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 5,
                () => 'must be >= 5',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pagination_token: Type.Optional(Type.String({ minLength: 1 })),
        start_time: Type.Optional(Type.String({ format: 'date-time' })),
        end_time: Type.Optional(Type.String({ format: 'date-time' })),
        since_id: Type.Optional(Type.String({ pattern: '^[0-9]{1,19}$' })),
        until_id: Type.Optional(Type.String({ pattern: '^[0-9]{1,19}$' })),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article.cover_media'),
              Type.Literal('article.media_entities'),
              Type.Literal('attachments.media_keys'),
              Type.Literal('attachments.media_source_tweet'),
              Type.Literal('attachments.poll_ids'),
              Type.Literal('author_id'),
              Type.Literal('edit_history_post_ids'),
              Type.Literal('entities.mentions.username'),
              Type.Literal('geo.place_id'),
              Type.Literal('in_reply_to_user_id'),
              Type.Literal('referenced_posts'),
              Type.Literal('username'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        'media.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alt_text'),
              Type.Literal('duration_ms'),
              Type.Literal('height'),
              Type.Literal('media_key'),
              Type.Literal('non_public_metrics'),
              Type.Literal('organic_metrics'),
              Type.Literal('preview_image_url'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('revenue'),
              Type.Literal('type'),
              Type.Literal('url'),
              Type.Literal('variants'),
              Type.Literal('width'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Media object.',
            },
          ),
        ),
        'poll.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('duration_minutes'),
              Type.Literal('end_datetime'),
              Type.Literal('id'),
              Type.Literal('options'),
              Type.Literal('voting_status'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Poll object.',
            },
          ),
        ),
        'place.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('contained_within'),
              Type.Literal('country'),
              Type.Literal('country_code'),
              Type.Literal('full_name'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('name'),
              Type.Literal('place_type'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Place object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/muting',
    tbValidator('param', Type.Object({ id: UserIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pagination_token: Type.Optional(Type.String()),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('affiliation'),
              Type.Literal('most_recent_post_id'),
              Type.Literal('pinned_post_id'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/muting',
    tbValidator('param', Type.Object({ id: UserIdSchema })),
    tbValidator('json', MuteUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/owned_lists',
    tbValidator('param', Type.Object({ id: UserIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
        pagination_token: Type.Optional(Type.String()),
        'list.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('follower_count'),
              Type.Literal('id'),
              Type.Literal('member_count'),
              Type.Literal('name'),
              Type.Literal('private'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a List object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(Type.Literal('owner_id'), { minItems: 1, uniqueItems: true }),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/pinned_lists',
    tbValidator('param', Type.Object({ id: UserIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        'list.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('follower_count'),
              Type.Literal('id'),
              Type.Literal('member_count'),
              Type.Literal('name'),
              Type.Literal('private'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a List object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(Type.Literal('owner_id'), { minItems: 1, uniqueItems: true }),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/pinned_lists',
    tbValidator('param', Type.Object({ id: UserIdSchema })),
    tbValidator('json', PinListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/pinned_lists/:list_id',
    tbValidator('param', Type.Object({ id: UserIdSchema, list_id: ListIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/public_keys',
    tbValidator('param', Type.Object({ id: UserIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        'public_key.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('identity_public_key_signature'),
              Type.Literal('juicebox_config'),
              Type.Literal('public_key'),
              Type.Literal('public_key_version'),
              Type.Literal('signing_public_key'),
              Type.Literal('user_id'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a PublicKey object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/public_keys',
    tbValidator('param', Type.Object({ id: UserIdSchema })),
    tbValidator('json', AddUserPublicKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/retweets',
    tbValidator('param', Type.Object({ id: UserIdSchema })),
    tbValidator('json', RepostPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/retweets/:source_tweet_id',
    tbValidator(
      'param',
      Type.Object({ id: UserIdSchema, source_tweet_id: Type.String({ pattern: '^[0-9]{1,19}$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/2/users/:id/sources', tbValidator('param', Type.Object({ id: UserIdSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/2/users/:id/sources',
    tbValidator('param', Type.Object({ id: UserIdSchema })),
    tbValidator('json', CreateUserSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/sources/:source_id',
    tbValidator(
      'param',
      Type.Object({ id: UserIdSchema, source_id: Type.String({ pattern: '^[a-zA-Z0-9]{1,32}$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/users/:id/sources/:source_id',
    tbValidator(
      'param',
      Type.Object({ id: UserIdSchema, source_id: Type.String({ pattern: '^[a-zA-Z0-9]{1,32}$' }) }),
    ),
    tbValidator('json', UpdateUserSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/sources/:source_id',
    tbValidator(
      'param',
      Type.Object({ id: UserIdSchema, source_id: Type.String({ pattern: '^[a-zA-Z0-9]{1,32}$' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/timelines/reverse_chronological',
    tbValidator('param', Type.Object({ id: UserIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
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
        pagination_token: Type.Optional(Type.String({ minLength: 1 })),
        start_time: Type.Optional(Type.String({ format: 'date-time' })),
        end_time: Type.Optional(Type.String({ format: 'date-time' })),
        since_id: Type.Optional(Type.String({ pattern: '^[0-9]{1,19}$' })),
        until_id: Type.Optional(Type.String({ pattern: '^[0-9]{1,19}$' })),
        exclude: Type.Optional(
          Type.Array(Type.Union([Type.Literal('replies'), Type.Literal('retweets')]), {
            uniqueItems: true,
          }),
        ),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article.cover_media'),
              Type.Literal('article.media_entities'),
              Type.Literal('attachments.media_keys'),
              Type.Literal('attachments.media_source_tweet'),
              Type.Literal('attachments.poll_ids'),
              Type.Literal('author_id'),
              Type.Literal('edit_history_post_ids'),
              Type.Literal('entities.mentions.username'),
              Type.Literal('geo.place_id'),
              Type.Literal('in_reply_to_user_id'),
              Type.Literal('referenced_posts'),
              Type.Literal('username'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        'media.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alt_text'),
              Type.Literal('duration_ms'),
              Type.Literal('height'),
              Type.Literal('media_key'),
              Type.Literal('non_public_metrics'),
              Type.Literal('organic_metrics'),
              Type.Literal('preview_image_url'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('revenue'),
              Type.Literal('type'),
              Type.Literal('url'),
              Type.Literal('variants'),
              Type.Literal('width'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Media object.',
            },
          ),
        ),
        'poll.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('duration_minutes'),
              Type.Literal('end_datetime'),
              Type.Literal('id'),
              Type.Literal('options'),
              Type.Literal('voting_status'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Poll object.',
            },
          ),
        ),
        'place.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('contained_within'),
              Type.Literal('country'),
              Type.Literal('country_code'),
              Type.Literal('full_name'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('name'),
              Type.Literal('place_type'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Place object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/tweets',
    tbValidator('param', Type.Object({ id: UserIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        max_results: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 5,
                () => 'must be >= 5',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pagination_token: Type.Optional(Type.String({ minLength: 1 })),
        start_time: Type.Optional(Type.String({ format: 'date-time' })),
        end_time: Type.Optional(Type.String({ format: 'date-time' })),
        since_id: Type.Optional(Type.String({ pattern: '^[0-9]{1,19}$' })),
        until_id: Type.Optional(Type.String({ pattern: '^[0-9]{1,19}$' })),
        exclude: Type.Optional(
          Type.Array(Type.Union([Type.Literal('replies'), Type.Literal('retweets')]), {
            minItems: 1,
            uniqueItems: true,
          }),
        ),
        'post.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article'),
              Type.Literal('article_title'),
              Type.Literal('attachments'),
              Type.Literal('card_uri'),
              Type.Literal('community_id'),
              Type.Literal('context_annotations'),
              Type.Literal('conversation_id'),
              Type.Literal('created_at'),
              Type.Literal('display_text_range'),
              Type.Literal('edit_controls'),
              Type.Literal('entities'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('lang'),
              Type.Literal('matched_media_notes'),
              Type.Literal('media_metadata'),
              Type.Literal('non_public_metrics'),
              Type.Literal('note_post'),
              Type.Literal('note_request_suggestions'),
              Type.Literal('organic_metrics'),
              Type.Literal('paid_partnership'),
              Type.Literal('possibly_sensitive'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('reply_settings'),
              Type.Literal('scopes'),
              Type.Literal('source'),
              Type.Literal('suggested_source_links'),
              Type.Literal('suggested_source_links_with_counts'),
              Type.Literal('text'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Post object.',
            },
          ),
        ),
        expansions: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('article.cover_media'),
              Type.Literal('article.media_entities'),
              Type.Literal('attachments.media_keys'),
              Type.Literal('attachments.media_source_tweet'),
              Type.Literal('attachments.poll_ids'),
              Type.Literal('author_id'),
              Type.Literal('edit_history_post_ids'),
              Type.Literal('entities.mentions.username'),
              Type.Literal('geo.place_id'),
              Type.Literal('in_reply_to_user_id'),
              Type.Literal('referenced_posts'),
              Type.Literal('username'),
            ]),
            { minItems: 1, uniqueItems: true },
          ),
        ),
        'user.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('active_follower_count'),
              Type.Literal('confirmed_email'),
              Type.Literal('connection_status'),
              Type.Literal('created_at'),
              Type.Literal('description'),
              Type.Literal('entities'),
              Type.Literal('id'),
              Type.Literal('is_identity_verified'),
              Type.Literal('location'),
              Type.Literal('name'),
              Type.Literal('org_only'),
              Type.Literal('parody'),
              Type.Literal('profile_banner_url'),
              Type.Literal('profile_image_url'),
              Type.Literal('protected'),
              Type.Literal('public_metrics'),
              Type.Literal('receives_your_chat'),
              Type.Literal('receives_your_dm'),
              Type.Literal('subscriber_count'),
              Type.Literal('subscribes_to_you'),
              Type.Literal('subscription'),
              Type.Literal('subscription_type'),
              Type.Literal('url'),
              Type.Literal('username'),
              Type.Literal('verified'),
              Type.Literal('verified_followers_count'),
              Type.Literal('verified_type'),
              Type.Literal('withheld'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a User object.',
            },
          ),
        ),
        'media.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alt_text'),
              Type.Literal('duration_ms'),
              Type.Literal('height'),
              Type.Literal('media_key'),
              Type.Literal('non_public_metrics'),
              Type.Literal('organic_metrics'),
              Type.Literal('preview_image_url'),
              Type.Literal('promoted_metrics'),
              Type.Literal('public_metrics'),
              Type.Literal('revenue'),
              Type.Literal('type'),
              Type.Literal('url'),
              Type.Literal('variants'),
              Type.Literal('width'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Media object.',
            },
          ),
        ),
        'poll.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('duration_minutes'),
              Type.Literal('end_datetime'),
              Type.Literal('id'),
              Type.Literal('options'),
              Type.Literal('voting_status'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Poll object.',
            },
          ),
        ),
        'place.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('contained_within'),
              Type.Literal('country'),
              Type.Literal('country_code'),
              Type.Literal('full_name'),
              Type.Literal('geo'),
              Type.Literal('id'),
              Type.Literal('name'),
              Type.Literal('place_type'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a Place object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:source_user_id/blocking/:target_user_id',
    tbValidator(
      'param',
      Type.Object({ source_user_id: UserIdSchema, target_user_id: UserIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:source_user_id/following/:target_user_id',
    tbValidator(
      'param',
      Type.Object({ source_user_id: UserIdSchema, target_user_id: UserIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:source_user_id/muting/:target_user_id',
    tbValidator(
      'param',
      Type.Object({ source_user_id: UserIdSchema, target_user_id: UserIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/webhooks',
    tbValidator(
      'query',
      Type.Object({
        'webhook_config.fields': Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('created_at'),
              Type.Literal('id'),
              Type.Literal('url'),
              Type.Literal('valid'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The fields available for a WebhookConfig object.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/webhooks', tbValidator('json', CreateWebhooksRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/2/webhooks/replay', tbValidator('json', CreateWebhookReplayJobRequestSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/2/webhooks/:webhook_id',
    tbValidator('param', Type.Object({ webhook_id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/webhooks/:webhook_id',
    tbValidator('param', Type.Object({ webhook_id: Type.String({ pattern: '^[0-9]{1,19}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
