import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
  .post('/2/account', sValidator('json', EnsureAccountRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/2/account_activity/subscriptions/count', (c) => { throw new Error('Not implemented') })
  .get(
    '/2/account_activity/webhooks/:webhook_id/subscriptions/all',
    sValidator('param', type({ webhook_id: WebhookConfigIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/account_activity/webhooks/:webhook_id/subscriptions/all',
    sValidator('param', type({ webhook_id: WebhookConfigIdSchema })),
    sValidator('json', CreateAccountActivitySubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/account_activity/webhooks/:webhook_id/subscriptions/all/list',
    sValidator('param', type({ webhook_id: WebhookConfigIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/account_activity/webhooks/:webhook_id/subscriptions/:user_id/all',
    sValidator('param', type({ webhook_id: WebhookConfigIdSchema, user_id: UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/activity/stream',
    sValidator(
      'query',
      type({
        'backfill_minutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
          ),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/activity/subscriptions',
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
          ),
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'),
        ),
        'user_id?': UserIdSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/activity/subscriptions',
    sValidator('json', CreateActivitySubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/activity/subscriptions',
    sValidator(
      'query',
      type({
        ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(type('string').and(/^[0-9]{1,19}$/)).array()).and(
            type('1 <= unknown[] <= 100'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/activity/subscriptions/:subscription_id',
    sValidator('param', type({ subscription_id: type('string').and(/^[0-9]{1,19}$/) })),
    sValidator('json', UpdateActivitySubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/activity/subscriptions/:subscription_id',
    sValidator('param', type({ subscription_id: type('string').and(/^[0-9]{1,19}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/articles/draft', sValidator('json', ArticleCreateDraftRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/2/articles/:article_id/publish',
    sValidator('param', type({ article_id: type('string').and(/^[0-9]{1,19}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/bots',
    sValidator(
      'query',
      type({
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/bots', sValidator('json', CreateBotRequestSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/2/bots/:id',
    sValidator('param', type({ id: type('string').and(/^[0-9]{1,19}$/) })),
    sValidator('json', UpdateBotRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/bots/:id',
    sValidator('param', type({ id: type('string').and(/^[0-9]{1,19}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/bots/:id/token',
    sValidator('param', type({ id: type('string').and(/^[0-9]{1,19}$/) })),
    sValidator('json', RotateBotTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/bots/:id/token',
    sValidator('param', type({ id: type('string').and(/^[0-9]{1,19}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/broadcasts',
    sValidator(
      'query',
      type({
        'ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(type('string').and(/^[a-zA-Z0-9]{1,24}$/)).array()).and(
            type('1 <= unknown[] <= 100'),
          ),
        ),
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'broadcast.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Broadcast object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/broadcasts', sValidator('json', CreateBroadcastRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/2/broadcasts/categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/2/broadcasts/chat/moderators',
    sValidator(
      'query',
      type({
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/broadcasts/chat/moderators',
    sValidator('json', AddChatModeratorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/broadcasts/chat/moderators/:user_id',
    sValidator('param', type({ user_id: type('string').and(/^[1-9][0-9]{0,18}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/broadcasts/chat/mutes',
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'broadcast_chat_mute.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'end_at_ms'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a BroadcastChatMute object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'user_id'[]")
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/broadcasts/chat/mutes', sValidator('json', MuteChatUserRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/2/broadcasts/chat/mutes/:user_id',
    sValidator('param', type({ user_id: type('string').and(/^[1-9][0-9]{0,18}$/) })),
    sValidator('query', type({ 'broadcast_id?': type('string').and(/^[a-zA-Z0-9]{1,24}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/broadcasts/scheduled',
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'oldest_start_time?': 'string',
        'newest_start_time?': 'string',
        'pagination_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/broadcasts/scheduled',
    sValidator('json', CreateScheduledBroadcastRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/broadcasts/scheduled/:id',
    sValidator('param', type({ id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/broadcasts/scheduled/:id',
    sValidator('param', type({ id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) })),
    sValidator('json', UpdateScheduledBroadcastRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/broadcasts/scheduled/:id',
    sValidator('param', type({ id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) })),
    sValidator(
      'query',
      type({
        'roll_forward?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/broadcasts/scheduled/:id/live',
    sValidator('param', type({ id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/broadcasts/:id',
    sValidator('param', type({ id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) })),
    sValidator(
      'query',
      type({
        'broadcast.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Broadcast object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/broadcasts/:id',
    sValidator('param', type({ id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) })),
    sValidator('json', UpdateBroadcastRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/broadcasts/:id',
    sValidator('param', type({ id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/broadcasts/:id/chat',
    sValidator('param', type({ id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 200',
          ),
        'pagination_token?': 'string',
        'broadcast_chat_message.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'author_name' | 'author_username' | 'broadcast_id' | 'created_at_ms' | 'id' | 'relay_source' | 'relay_user' | 'reply_to' | 'text'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a BroadcastChatMessage object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'author_id'[]")
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/broadcasts/:id/chat',
    sValidator('param', type({ id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) })),
    sValidator('json', SendBroadcastChatRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/broadcasts/:id/chat/mutes',
    sValidator('param', type({ id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) })),
    sValidator('json', MuteBroadcastChatUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/broadcasts/:id/chat/mutes/:user_id',
    sValidator(
      'param',
      type({
        id: type('string').and(/^[a-zA-Z0-9]{1,24}$/),
        user_id: type('string').and(/^[1-9][0-9]{0,18}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/broadcasts/:id/chat/:message_id',
    sValidator(
      'param',
      type({
        id: type('string').and(/^[a-zA-Z0-9]{1,24}$/),
        message_id: type('string').and(/^[0-9]{1,19}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/broadcasts/:id/state',
    sValidator('param', type({ id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) })),
    sValidator('json', UpdateBroadcastStateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/calls', sValidator('json', CreateCallRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/calls/scheduled',
    sValidator(
      'query',
      type({
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'scheduled_call.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'calendar' | 'call_id' | 'description' | 'end_time' | 'id' | 'join_url' | 'occurrence_start_time' | 'recurrence' | 'start_time' | 'status' | 'time_zone' | 'title'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a ScheduledCall object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'call_id' | 'invitees' | 'organizer_id'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'call.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'conversation_id' | 'created_at' | 'id' | 'join_policy' | 'join_url' | 'participant_count' | 'title' | 'viewer_may_join'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Call object.'),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/calls/scheduled', sValidator('json', ScheduleCallRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/calls/scheduled/:id',
    sValidator('param', type({ id: type('string').and(/^[0-9]{1,19}$/) })),
    sValidator(
      'query',
      type({
        'scheduled_call.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'calendar' | 'call_id' | 'description' | 'end_time' | 'id' | 'join_url' | 'occurrence_start_time' | 'recurrence' | 'start_time' | 'status' | 'time_zone' | 'title'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a ScheduledCall object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'call_id' | 'invitees' | 'organizer_id'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'call.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'conversation_id' | 'created_at' | 'id' | 'join_policy' | 'join_url' | 'participant_count' | 'title' | 'viewer_may_join'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Call object.'),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/calls/scheduled/:id',
    sValidator('param', type({ id: type('string').and(/^[0-9]{1,19}$/) })),
    sValidator('json', UpdateScheduledCallRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/calls/scheduled/:id',
    sValidator('param', type({ id: type('string').and(/^[0-9]{1,19}$/) })),
    sValidator(
      'query',
      type({
        'scope?': "'all' | 'this' | 'this_and_following'",
        'occurrence_start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'notify_invitees?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/calls/scheduled/:id/rsvp',
    sValidator('param', type({ id: type('string').and(/^[0-9]{1,19}$/) })),
    sValidator('json', RespondToScheduledCallRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/calls/:id',
    sValidator('param', type({ id: type('string').and(/^[A-Za-z0-9_-]{1,64}$/) })),
    sValidator(
      'query',
      type({
        'call.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'conversation_id' | 'created_at' | 'id' | 'join_policy' | 'join_url' | 'participant_count' | 'title' | 'viewer_may_join'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Call object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'host_id'[]")
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/calls/:id/join',
    sValidator('param', type({ id: type('string').and(/^[A-Za-z0-9_-]{1,64}$/) })),
    sValidator('json', JoinCallRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/calls/:id/leave',
    sValidator('param', type({ id: type('string').and(/^[A-Za-z0-9_-]{1,64}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/conversations',
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
          ),
        'pagination_token?': 'string',
        'unread_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'type?': "'direct' | 'group'",
        'is_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_muted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'participant_ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(type('string').and(/^[0-9]{1,19}$/)).array())
            .and(type('1 <= unknown[] <= 10'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'participant_query?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'chat_conversation.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a ChatConversation object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'admin_ids' | 'member_ids' | 'participant_ids'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/group',
    sValidator('json', CreateChatConversationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/chat/conversations/group/initialize', (c) => { throw new Error('Not implemented') })
  .get(
    '/2/chat/conversations/:id',
    sValidator(
      'param',
      type({ id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator(
      'query',
      type({
        'chat_conversation.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a ChatConversation object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'admin_ids' | 'member_ids' | 'participant_ids'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/chat/conversations/:id',
    sValidator('param', type({ id: type('string').and(/^g[0-9]{1,19}$/) })),
    sValidator('json', UpdateChatGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/chat/conversations/:id',
    sValidator(
      'param',
      type({ id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator('json', DeleteChatConversationLegacyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/conversations/:id/admin_requests',
    sValidator('param', type({ id: type('string').and(/^g[0-9]{1,19}$/) })),
    sValidator(
      'query',
      type({
        'pagination_token?': 'string',
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/admin_requests',
    sValidator('param', type({ id: type('string').and(/^g[0-9]{1,19}$/) })),
    sValidator('json', CreateChatGroupAdminRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/admin_requests/:user_id/approve',
    sValidator(
      'param',
      type({
        id: type('string').and(/^g[0-9]{1,19}$/),
        user_id: type('string').and(/^[0-9]{1,19}$/),
      }),
    ),
    sValidator('json', ApproveChatGroupAdminRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/admin_requests/:user_id/reject',
    sValidator(
      'param',
      type({
        id: type('string').and(/^g[0-9]{1,19}$/),
        user_id: type('string').and(/^[0-9]{1,19}$/),
      }),
    ),
    sValidator('json', RejectChatGroupAdminRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/chat/conversations/:id/admin_settings',
    sValidator('param', type({ id: type('string').and(/^g[0-9]{1,19}$/) })),
    sValidator('json', UpdateChatGroupAdminSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/admins',
    sValidator('param', type({ id: type('string').and(/^g[0-9]{1,19}$/) })),
    sValidator('json', AddChatGroupAdminsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/admins/remove',
    sValidator('param', type({ id: type('string').and(/^g[0-9]{1,19}$/) })),
    sValidator('json', RemoveChatGroupAdminsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/archive',
    sValidator(
      'param',
      type({ id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator('json', ArchiveChatConversationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/chat/conversations/:id/archive',
    sValidator(
      'param',
      type({ id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator('json', UnarchiveChatConversationLegacyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/delete',
    sValidator(
      'param',
      type({ id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator('json', DeleteChatConversationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/conversations/:id/events',
    sValidator(
      'param',
      type({ id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': 'string',
        'chat_message_event.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'conversation_id' | 'conversation_key_version' | 'conversation_token' | 'created_at' | 'encoded_event' | 'id' | 'is_trusted' | 'message_event_signature' | 'previous_id' | 'sender_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a ChatMessageEvent object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/invite',
    sValidator('param', type({ id: type('string').and(/^g[0-9]{1,19}$/) })),
    sValidator('json', EnableChatGroupInviteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/invite/disable',
    sValidator('param', type({ id: type('string').and(/^g[0-9]{1,19}$/) })),
    sValidator('json', DisableChatGroupInviteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/conversations/:id/invites/:token',
    sValidator(
      'param',
      type({
        id: type('string').and(/^g[0-9]{1,19}$/),
        token: type('string').and(/^[A-Za-z0-9_-]{10}$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'chat_group_invite.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'conversation_id' | 'expires_at' | 'group_avatar_url' | 'group_name' | 'invite_url' | 'join_state' | 'member_count' | 'token' | 'welcome_message'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a ChatGroupInvite object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/join_requests',
    sValidator('param', type({ id: type('string').and(/^g[0-9]{1,19}$/) })),
    sValidator('json', CreateChatGroupJoinRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/join_requests/reject',
    sValidator('param', type({ id: type('string').and(/^g[0-9]{1,19}$/) })),
    sValidator('json', RejectChatGroupJoinRequestsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/keys',
    sValidator(
      'param',
      type({ id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator('json', AddConversationKeysRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/members',
    sValidator(
      'param',
      type({ id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator('json', AddChatGroupMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/members/remove',
    sValidator(
      'param',
      type({ id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator('json', RemoveChatGroupMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/chat/conversations/:id/message_ttl',
    sValidator(
      'param',
      type({ id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator('json', UpdateChatConversationMessageTtlRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/message_ttl/remove',
    sValidator(
      'param',
      type({ id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator('json', DeleteChatConversationMessageTtlRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/messages',
    sValidator(
      'param',
      type({ id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator('json', SendChatMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/messages/delete',
    sValidator(
      'param',
      type({ id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator('json', DeleteChatMessagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/mute',
    sValidator(
      'param',
      type({ id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator('json', MuteChatConversationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/conversations/:id/pinned_messages',
    sValidator(
      'param',
      type({ id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator(
      'query',
      type({
        'pagination_token?': type('string').and(/^[0-9]{1,19}$/),
        'chat_pinned_message.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'encoded_event'[]")
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a ChatPinnedMessage object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/read',
    sValidator(
      'param',
      type({ id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator('json', MarkChatConversationReadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/chat/conversations/:id/screen_capture',
    sValidator(
      'param',
      type({ id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator('json', UpdateChatConversationScreenCaptureRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/typing',
    sValidator(
      'param',
      type({ id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/unarchive',
    sValidator(
      'param',
      type({ id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator('json', UnarchiveChatConversationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/unmute',
    sValidator(
      'param',
      type({ id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator('json', UnmuteChatConversationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/unread',
    sValidator(
      'param',
      type({ id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/media/upload/initialize',
    sValidator('json', ChatMediaUploadInitializeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/media/upload/:id/append',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', ChatMediaUploadAppendRequestSchema),
    sValidator(
      'form',
      type({
        conversation_id: type('string').describe('The XChat conversation the upload belongs to.'),
        media: type('File | string').describe(
          'The media segment bytes: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
        ),
        media_hash_key: type('string').describe(
          'The media hash key returned by the initialize step.',
        ),
        segment_index: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 999')
          .describe('The index of this segment in the upload sequence.'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/media/upload/:id/finalize',
    sValidator('param', type({ id: type('string').and(/^[0-9]{1,19}$/) })),
    sValidator('json', ChatMediaUploadFinalizeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/media/:id/:media_hash_key',
    sValidator(
      'param',
      type({
        id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        media_hash_key: type('string').and(/^[a-zA-Z0-9]{1,50}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/message_requests',
    sValidator(
      'query',
      type({
        'inbox_type?': "'you_may_know' | 'low_quality'",
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 50',
          ),
        'pagination_token?': type('string').and(/^[0-9]{1,10}$/),
        'chat_message_request.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'conversation_id' | 'conversation_key_events' | 'encoded_message_create_event' | 'has_more_events' | 'message_events' | 'sender_id' | 'sender_recently_modified_profile' | 'social_proof_user_ids'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a ChatMessageRequest object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/message_requests/:id',
    sValidator(
      'param',
      type({ id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19})$/) }),
    ),
    sValidator(
      'query',
      type({
        'chat_message_request_detail.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'conversation_id' | 'conversation_key_events' | 'has_more_events' | 'message_events' | 'message_request_state' | 'participant_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a ChatMessageRequestDetail object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/message_requests/:id/accept',
    sValidator(
      'param',
      type({ id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19})$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/settings',
    sValidator(
      'query',
      type({
        'chat_settings.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'allow_dms_from' | 'always_allow_dms_from_subscribers' | 'av_settings' | 'dm_quality_filter' | 'dm_receipt_settings'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a ChatSettings object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/2/chat/settings', sValidator('json', UpdateChatSettingsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/communities/search',
    sValidator(
      'query',
      type({
        query: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 10 & number.integer <= 100',
          ),
        'next_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'community.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'access' | 'created_at' | 'description' | 'id' | 'join_policy' | 'member_count' | 'name'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Community object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/communities/:id',
    sValidator('param', type({ id: CommunityIdSchema })),
    sValidator(
      'query',
      type({
        'community.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'access' | 'created_at' | 'description' | 'id' | 'join_policy' | 'member_count' | 'name'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Community object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/compliance/jobs',
    sValidator(
      'query',
      type({
        type: "'tweets' | 'users'",
        'status?': "'created' | 'in_progress' | 'failed' | 'complete'",
        'compliance_job.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'download_expires_at' | 'download_url' | 'id' | 'name' | 'resumable' | 'status' | 'type' | 'upload_expires_at' | 'upload_url'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a ComplianceJob object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/compliance/jobs',
    sValidator(
      'query',
      type({
        'compliance_job.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'download_expires_at' | 'download_url' | 'id' | 'name' | 'resumable' | 'status' | 'type' | 'upload_expires_at' | 'upload_url'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a ComplianceJob object.'),
      }),
    ),
    sValidator('json', CreateComplianceJobsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/compliance/jobs/:id',
    sValidator('param', type({ id: type('string').and(/^[0-9]{1,19}$/) })),
    sValidator(
      'query',
      type({
        'compliance_job.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'download_expires_at' | 'download_url' | 'id' | 'name' | 'resumable' | 'status' | 'type' | 'upload_expires_at' | 'upload_url'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a ComplianceJob object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/compliance/jobs/:id',
    sValidator('param', type({ id: type('string').and(/^[0-9]{1,19}$/) })),
    sValidator(
      'query',
      type({
        'compliance_job.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'download_expires_at' | 'download_url' | 'id' | 'name' | 'resumable' | 'status' | 'type' | 'upload_expires_at' | 'upload_url'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a ComplianceJob object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/compliance/jobs/:id/download',
    sValidator('param', type({ id: type('string').and(/^[0-9]{1,19}$/) })),
    sValidator(
      'query',
      type({
        token: 'string',
        'compliance_job.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'download_expires_at' | 'download_url' | 'id' | 'name' | 'resumable' | 'status' | 'type' | 'upload_expires_at' | 'upload_url'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a ComplianceJob object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/compliance/jobs/:id/upload',
    sValidator('param', type({ id: type('string').and(/^[0-9]{1,19}$/) })),
    sValidator(
      'query',
      type({
        token: 'string',
        'compliance_job.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'download_expires_at' | 'download_url' | 'id' | 'name' | 'resumable' | 'status' | 'type' | 'upload_expires_at' | 'upload_url'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a ComplianceJob object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/connections',
    sValidator(
      'query',
      type({
        'status?': "'active' | 'inactive' | 'all'",
        'endpoints?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'filtered_stream' | 'sample_stream' | 'sample10_stream' | 'firehose_stream' | 'tweets_compliance_stream' | 'users_compliance_stream' | 'tweet_label_stream' | 'firehose_stream_lang_en' | 'firehose_stream_lang_ja' | 'firehose_stream_lang_ko' | 'firehose_stream_lang_pt' | 'likes_firehose_stream' | 'likes_sample10_stream' | 'likes_compliance_stream'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': 'string',
        'connection.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'client_ip' | 'connected_at' | 'disconnect_reason' | 'disconnected_at' | 'endpoint_name' | 'id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Connection object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/2/connections', sValidator('json', DeleteConnectionsByUuidsRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/2/connections/all', (c) => { throw new Error('Not implemented') })
  .delete(
    '/2/connections/:endpoint_id',
    sValidator(
      'param',
      type({
        endpoint_id:
          "'filtered_stream' | 'sample_stream' | 'sample10_stream' | 'firehose_stream' | 'tweets_compliance_stream' | 'users_compliance_stream' | 'tweet_label_stream' | 'firehose_stream_lang_en' | 'firehose_stream_lang_ja' | 'firehose_stream_lang_ko' | 'firehose_stream_lang_pt' | 'likes_firehose_stream' | 'likes_sample10_stream' | 'likes_compliance_stream'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/dm_conversations',
    sValidator('json', CreateDirectMessagesConversationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_conversations/media/:dm_id/:media_id/:resource_id',
    sValidator('param', type({ dm_id: 'string', media_id: 'string', resource_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_conversations/with/:participant_id/dm_events',
    sValidator('param', type({ participant_id: type('string').and(/^[0-9]{1,19}$/) })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'),
        ),
        'event_types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'MessageCreate' | 'ParticipantsJoin' | 'ParticipantsLeave'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'dm_event.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments' | 'created_at' | 'dm_conversation_id' | 'entities' | 'event_type' | 'id' | 'text'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a DmEvent object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'attachments.media_keys' | 'attachments.media_keys' | 'participant_ids' | 'referenced_posts' | 'sender_id'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/dm_conversations/with/:participant_id/messages',
    sValidator('param', type({ participant_id: type('string').and(/^[0-9]{1,19}$/) })),
    sValidator('json', CreateDirectMessagesByParticipantIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/dm_conversations/:dm_conversation_id/messages',
    sValidator('param', type({ dm_conversation_id: 'string' })),
    sValidator('json', CreateDirectMessagesByConversationIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_conversations/:id/dm_events',
    sValidator(
      'param',
      type({ id: type('string').and(/^([0-9]{1,19}-[0-9]{1,19}|[0-9]{15,19})$/) }),
    ),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'),
        ),
        'event_types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'MessageCreate' | 'ParticipantsJoin' | 'ParticipantsLeave'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'dm_event.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments' | 'created_at' | 'dm_conversation_id' | 'entities' | 'event_type' | 'id' | 'text'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a DmEvent object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'attachments.media_keys' | 'attachments.media_keys' | 'participant_ids' | 'referenced_posts' | 'sender_id'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_events',
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'),
        ),
        'event_types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'MessageCreate' | 'ParticipantsJoin' | 'ParticipantsLeave'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'dm_event.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments' | 'created_at' | 'dm_conversation_id' | 'entities' | 'event_type' | 'id' | 'text'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a DmEvent object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'attachments.media_keys' | 'attachments.media_keys' | 'participant_ids' | 'referenced_posts' | 'sender_id'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_events/:event_id',
    sValidator('param', type({ event_id: type('string').and(/^[0-9]{1,19}$/) })),
    sValidator(
      'query',
      type({
        'dm_event.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'attachments' | 'created_at' | 'dm_conversation_id' | 'entities' | 'event_type' | 'id' | 'text'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a DmEvent object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'attachments.media_keys' | 'attachments.media_keys' | 'participant_ids' | 'referenced_posts' | 'sender_id'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/dm_events/:event_id',
    sValidator('param', type({ event_id: type('string').and(/^[0-9]{1,19}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/likes/compliance/stream',
    sValidator(
      'query',
      type({
        'backfill_minutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
          ),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/likes/firehose/stream',
    sValidator(
      'query',
      type({
        'backfill_minutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
          ),
        partition: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 20',
          ),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'like_with_tweet_author.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'attachments_media_keys' | 'created_at' | 'id' | 'liked_tweet_author_id' | 'liked_tweet_id' | 'timestamp_ms'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type("'attachments.media_keys' | 'liked_tweet_author_id' | 'liked_tweet_id'").array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'media.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'tweet.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/likes/sample10/stream',
    sValidator(
      'query',
      type({
        'backfill_minutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
          ),
        partition: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2',
          ),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'like_with_tweet_author.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'attachments_media_keys' | 'created_at' | 'id' | 'liked_tweet_author_id' | 'liked_tweet_id' | 'timestamp_ms'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type("'attachments.media_keys' | 'liked_tweet_author_id' | 'liked_tweet_id'").array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'media.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'tweet.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/lists', sValidator('json', CreateListsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/lists/:id',
    sValidator('param', type({ id: ListIdSchema })),
    sValidator(
      'query',
      type({
        'list.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'follower_count' | 'id' | 'member_count' | 'name' | 'private'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a List object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'owner_id'[]")
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/lists/:id',
    sValidator('param', type({ id: ListIdSchema })),
    sValidator('json', UpdateListsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/2/lists/:id', sValidator('param', type({ id: ListIdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/lists/:id/followers',
    sValidator('param', type({ id: ListIdSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': 'string',
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/lists/:id/members',
    sValidator('param', type({ id: ListIdSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': 'string',
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/lists/:id/members',
    sValidator('param', type({ id: ListIdSchema })),
    sValidator('json', AddListsMemberRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/lists/:id/members/:user_id',
    sValidator('param', type({ id: ListIdSchema, user_id: UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/lists/:id/tweets',
    sValidator('param', type({ id: ListIdSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
        'poll.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
        'place.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/media',
    sValidator(
      'query',
      type({
        media_keys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(type('string').and(/^([0-9]+)_([0-9]+)$/)).array()).and(
            type('1 <= unknown[] <= 100'),
          ),
        ),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/media/amplify/posts',
    sValidator('json', AddPostToAmplifyProgramsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/2/media/amplify/programs', (c) => { throw new Error('Not implemented') })
  .get(
    '/2/media/amplify/programs/:program_id',
    sValidator('param', type({ program_id: type('string').and(/^[A-Za-z0-9_-]{1,64}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/media/amplify/programs/:program_id/posts',
    sValidator('param', type({ program_id: type('string').and(/^[A-Za-z0-9_-]{1,64}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/media/analytics',
    sValidator(
      'query',
      type({
        media_keys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(type('string').and(/^([0-9]+)_([0-9]+)$/)).array()).and(
            type('1 <= unknown[] <= 100'),
          ),
        ),
        start_time: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        end_time: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'granularity?': "'hourly' | 'daily' | 'total'",
        'media_analytics.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'cta_url_clicks' | 'cta_watch_clicks' | 'media_key' | 'play_from_tap' | 'playback25' | 'playback50' | 'playback75' | 'playback_complete' | 'playback_start' | 'timestamp' | 'timestamped_metrics' | 'video_views' | 'watch_time_ms'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a MediaAnalytics object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/media/library', sValidator('json', AddMediaToLibraryRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/media/library/categories',
    sValidator(
      'query',
      type({ 'lang?': type('string').and(/^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/media/library/:media_key',
    sValidator('param', type({ media_key: type('string').and(/^[0-9]+_[0-9]+$/) })),
    sValidator('json', UpdateMediaInLibraryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/media/library/:media_key',
    sValidator('param', type({ media_key: type('string').and(/^[0-9]+_[0-9]+$/) })),
    sValidator('json', RemoveMediaFromLibraryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/media/metadata', sValidator('json', CreateMediaMetadataRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/2/media/subtitles', sValidator('json', CreateMediaSubtitlesRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/2/media/subtitles', sValidator('json', DeleteMediaSubtitlesRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/media/upload',
    sValidator('query', type({ media_id: MediaIdSchema, 'command?': "'STATUS'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/media/upload',
    sValidator('json', MediaUploadRequestSchema),
    sValidator('form', MediaUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/media/upload/initialize',
    sValidator('json', InitializeMediaUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/media/upload/:id/append',
    sValidator('param', type({ id: type('string').and(/^[0-9]{1,19}$/) })),
    sValidator('json', AppendMediaUploadRequestSchema),
    sValidator(
      'form',
      type({
        media: type('File | string').describe(
          'One segment of the file: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
        ),
        segment_index: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 9999')
          .describe("The segment's position in the file, counting from 0."),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/media/upload/:id/finalize',
    sValidator('param', type({ id: type('string').and(/^[0-9]{1,19}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/media/:media_key',
    sValidator('param', type({ media_key: type('string').and(/^([0-9]+)_([0-9]+)$/) })),
    sValidator(
      'query',
      type({
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/news/search',
    sValidator(
      'query',
      type({
        query: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'max_age_hours?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 720',
          ),
        'news.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'category' | 'cluster_posts_results' | 'contexts' | 'contexts' | 'contexts' | 'contexts' | 'disclaimer' | 'hook' | 'id' | 'keywords' | 'name' | 'summary' | 'updated_at'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a News object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/news/:id',
    sValidator('param', type({ id: type('string').and(/^[0-9]{1,19}$/) })),
    sValidator(
      'query',
      type({
        'news.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'category' | 'cluster_posts_results' | 'contexts' | 'contexts' | 'contexts' | 'contexts' | 'disclaimer' | 'hook' | 'id' | 'keywords' | 'name' | 'summary' | 'updated_at'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a News object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/notes', sValidator('json', CreateCommunityNotesRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/2/notes/evaluate', sValidator('json', EvaluateCommunityNotesRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/notes/search/notes_written',
    sValidator(
      'query',
      type({
        test_mode: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': 'string',
        'note.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type("'id' | 'info' | 'scoring_status' | 'status' | 'test_result'").array())
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Note object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/notes/search/posts_eligible_for_notes',
    sValidator(
      'query',
      type({
        test_mode: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': 'string',
        'post_selection?': 'string',
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
        'poll.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
        'place.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/2/notes/:id', sValidator('param', type({ id: NoteIdSchema })), (c) => { throw new Error('Not implemented') })
  .get('/2/openapi.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/2/posts/drafts',
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': type('string').and(/^[0-9]{1,19}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/posts/drafts', sValidator('json', CreatePostDraftRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/2/posts/drafts/:id',
    sValidator('param', type({ id: type('string').and(/^[0-9]{1,19}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/2/region', (c) => { throw new Error('Not implemented') })
  .get('/2/sources', (c) => { throw new Error('Not implemented') })
  .post('/2/sources', sValidator('json', CreateSourceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/2/sources/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/2/sources/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', UpdateSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/2/sources/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/2/sources/:id/stream_key', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/spaces',
    sValidator(
      'query',
      type({
        ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(type('string').and(/^[a-zA-Z0-9]{1,24}$/)).array()).and(
            type('1 <= unknown[] <= 100'),
          ),
        ),
        'space.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'ended_at' | 'id' | 'is_ticketed' | 'lang' | 'participant_count' | 'scheduled_start' | 'started_at' | 'state' | 'subscriber_count' | 'title' | 'updated_at'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Space object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'creator_id' | 'host_ids' | 'invited_user_ids' | 'speaker_ids' | 'topic_ids'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'topic.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type("'description' | 'id' | 'name'").array())
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Topic object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/by/creator_ids',
    sValidator(
      'query',
      type({
        user_ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(type('string').and(/^[0-9]{1,19}$/)).array()).and(
            type('1 <= unknown[] <= 100'),
          ),
        ),
        'space.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'ended_at' | 'id' | 'is_ticketed' | 'lang' | 'participant_count' | 'scheduled_start' | 'started_at' | 'state' | 'subscriber_count' | 'title' | 'updated_at'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Space object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'creator_id' | 'host_ids' | 'invited_user_ids' | 'speaker_ids' | 'topic_ids'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'topic.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type("'description' | 'id' | 'name'").array())
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Topic object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/search',
    sValidator(
      'query',
      type({
        query: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'state?': "'live' | 'scheduled' | 'all'",
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'space.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'ended_at' | 'id' | 'is_ticketed' | 'lang' | 'participant_count' | 'scheduled_start' | 'started_at' | 'state' | 'subscriber_count' | 'title' | 'updated_at'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Space object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'creator_id' | 'host_ids' | 'invited_user_ids' | 'speaker_ids' | 'topic_ids'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'topic.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type("'description' | 'id' | 'name'").array())
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Topic object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/:id',
    sValidator('param', type({ id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) })),
    sValidator(
      'query',
      type({
        'space.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'ended_at' | 'id' | 'is_ticketed' | 'lang' | 'participant_count' | 'scheduled_start' | 'started_at' | 'state' | 'subscriber_count' | 'title' | 'updated_at'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Space object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'creator_id' | 'host_ids' | 'invited_user_ids' | 'speaker_ids' | 'topic_ids'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'topic.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type("'description' | 'id' | 'name'").array())
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Topic object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/:id/buyers',
    sValidator('param', type({ id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/:id/tweets',
    sValidator('param', type({ id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': 'string',
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
        'poll.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
        'place.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/trends/by/woeid/:woeid',
    sValidator(
      'param',
      type({
        woeid: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'query',
      type({
        'max_trends?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 50',
          ),
        'trend.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type("'trend_name' | 'tweet_count'").array())
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Trend object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/trends/locations',
    sValidator(
      'query',
      type({
        'trend_location.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'country' | 'country_code' | 'name' | 'parent_id' | 'place_type' | 'woeid'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a TrendLocation object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets',
    sValidator(
      'query',
      type({
        ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(PostIdSchema).array()).and(type('1 <= unknown[] <= 100')),
        ),
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
        'poll.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
        'place.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/tweets', sValidator('json', CreatePostsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/tweets/analytics',
    sValidator(
      'query',
      type({
        ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(AnalyticsIdSchema).array()).and(type('1 <= unknown[] <= 100')),
        ),
        start_time: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        end_time: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'granularity?': "'hourly' | 'weekly' | 'daily' | 'total'",
        'analytics.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Analytics object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/compliance/stream',
    sValidator(
      'query',
      type({
        'backfill_minutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
          ),
        partition: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 4',
          ),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/counts/all',
    sValidator(
      'query',
      type({
        query: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'since_id?': type('string').and(/^[0-9]{1,19}$/),
        'until_id?': type('string').and(/^[0-9]{1,19}$/),
        'next_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'granularity?': "'minute' | 'hour' | 'day'",
        'search_count.fields?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/counts/recent',
    sValidator(
      'query',
      type({
        query: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'since_id?': type('string').and(/^[0-9]{1,19}$/),
        'until_id?': type('string').and(/^[0-9]{1,19}$/),
        'next_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'granularity?': "'minute' | 'hour' | 'day'",
        'search_count.fields?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/firehose/stream',
    sValidator(
      'query',
      type({
        'backfill_minutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
          ),
        'tweet.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'entities.note.mentions.username' | 'referenced_tweets.id' | 'referenced_tweets.id.attachments.media_keys' | 'referenced_tweets.id.author_id'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'media.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'poll.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'place.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        partition: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 20',
          ),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/firehose/stream/lang/en',
    sValidator(
      'query',
      type({
        'backfill_minutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
          ),
        'tweet.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'entities.note.mentions.username' | 'referenced_tweets.id' | 'referenced_tweets.id.attachments.media_keys' | 'referenced_tweets.id.author_id'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'media.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'poll.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'place.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        partition: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 8',
          ),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/firehose/stream/lang/ja',
    sValidator(
      'query',
      type({
        'backfill_minutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
          ),
        'tweet.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'entities.note.mentions.username' | 'referenced_tweets.id' | 'referenced_tweets.id.attachments.media_keys' | 'referenced_tweets.id.author_id'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'media.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'poll.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'place.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        partition: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2',
          ),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/firehose/stream/lang/ko',
    sValidator(
      'query',
      type({
        'backfill_minutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
          ),
        'tweet.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'entities.note.mentions.username' | 'referenced_tweets.id' | 'referenced_tweets.id.attachments.media_keys' | 'referenced_tweets.id.author_id'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'media.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'poll.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'place.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        partition: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2',
          ),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/firehose/stream/lang/pt',
    sValidator(
      'query',
      type({
        'backfill_minutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
          ),
        'tweet.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'entities.note.mentions.username' | 'referenced_tweets.id' | 'referenced_tweets.id.attachments.media_keys' | 'referenced_tweets.id.author_id'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'media.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'poll.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'place.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        partition: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2',
          ),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/label/stream',
    sValidator(
      'query',
      type({
        'backfill_minutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
          ),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/sample/stream',
    sValidator(
      'query',
      type({
        'backfill_minutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
          ),
        'tweet.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'entities.note.mentions.username' | 'referenced_tweets.id' | 'referenced_tweets.id.attachments.media_keys' | 'referenced_tweets.id.author_id'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'media.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'poll.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'place.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/sample10/stream',
    sValidator(
      'query',
      type({
        'backfill_minutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
          ),
        'tweet.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'entities.note.mentions.username' | 'referenced_tweets.id' | 'referenced_tweets.id.attachments.media_keys' | 'referenced_tweets.id.author_id'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'media.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'poll.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'place.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        partition: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2',
          ),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/all',
    sValidator(
      'query',
      type({
        query: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'since_id?': type('string').and(/^[0-9]{1,19}$/),
        'until_id?': type('string').and(/^[0-9]{1,19}$/),
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 10 & number.integer <= 500',
          ),
        'next_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'sort_order?': "'recency' | 'relevancy'",
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
        'poll.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
        'place.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/recent',
    sValidator(
      'query',
      type({
        query: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 10 & number.integer <= 100',
          ),
        'next_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'since_id?': type('string').and(/^[0-9]{1,19}$/),
        'until_id?': type('string').and(/^[0-9]{1,19}$/),
        'sort_order?': "'recency' | 'relevancy'",
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
        'poll.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
        'place.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/stream',
    sValidator(
      'query',
      type({
        'backfill_minutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
          ),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'tweet.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'entities.note.mentions.username' | 'referenced_tweets.id' | 'referenced_tweets.id.attachments.media_keys' | 'referenced_tweets.id.author_id'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'media.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'poll.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'place.fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/stream/rules',
    sValidator(
      'query',
      type({
        'ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(type('string').and(/^[0-9]{1,19}$/)).array()).and(type('unknown[] <= 1000')),
        ),
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
          ),
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length === 16 || ctx.mustBe('exactly 16 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/tweets/search/stream/rules',
    sValidator(
      'query',
      type({
        'dry_run?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'delete_all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', UpdateRulesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/stream/rules/counts',
    sValidator('query', type({ 'rules_count.fields?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/2/tweets/search/webhooks', (c) => { throw new Error('Not implemented') })
  .post(
    '/2/tweets/search/webhooks/:webhook_id',
    sValidator('param', type({ webhook_id: type('string').and(/^[0-9]{1,19}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/tweets/search/webhooks/:webhook_id',
    sValidator('param', type({ webhook_id: type('string').and(/^[0-9]{1,19}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/:id',
    sValidator('param', type({ id: PostIdSchema })),
    sValidator(
      'query',
      type({
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
        'poll.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
        'place.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/2/tweets/:id', sValidator('param', type({ id: PostIdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/tweets/:id/liking_users',
    sValidator('param', type({ id: PostIdSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/:id/quote_tweets',
    sValidator('param', type({ id: PostIdSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 10 & number.integer <= 100',
          ),
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'exclude?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'replies' | 'retweets'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
        'poll.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
        'place.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/:id/retweeted_by',
    sValidator('param', type({ id: PostIdSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/:id/retweets',
    sValidator('param', type({ id: PostIdSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
        'poll.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
        'place.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/tweets/:tweet_id/hidden',
    sValidator('param', type({ tweet_id: PostIdSchema })),
    sValidator('json', HidePostsReplyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/2/usage/credits', (c) => { throw new Error('Not implemented') })
  .get(
    '/2/usage/tweets',
    sValidator(
      'query',
      type({
        'days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 90',
          ),
        'usage.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'cap_reset_day' | 'daily_client_app_usage' | 'daily_project_usage' | 'project_cap' | 'project_id' | 'project_usage'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Usage object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users',
    sValidator(
      'query',
      type({
        ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(UserIdSchema).array()).and(type('1 <= unknown[] <= 100')),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/by',
    sValidator(
      'query',
      type({
        usernames: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(type('string').and(/^[A-Za-z0-9_]{1,15}$/)).array()).and(
            type('1 <= unknown[] <= 100'),
          ),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/by/username/:username',
    sValidator('param', type({ username: type('string').and(/^[A-Za-z0-9_]{1,15}$/) })),
    sValidator(
      'query',
      type({
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/compliance/stream',
    sValidator(
      'query',
      type({
        'backfill_minutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
          ),
        partition: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 4',
          ),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/me',
    sValidator(
      'query',
      type({
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/me/followers',
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
          ),
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/me/following',
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
          ),
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/personalized_trends',
    sValidator(
      'query',
      type({
        'personalized_trend.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type("'category' | 'post_count' | 'trend_name' | 'trending_since'").array())
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a PersonalizedTrend object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/public_keys',
    sValidator(
      'query',
      type({
        ids: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(PublicKeyIdSchema).array()).and(type('1 <= unknown[] <= 100')),
        ),
        'public_key.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'identity_public_key_signature' | 'juicebox_config' | 'public_key' | 'public_key_version' | 'signing_public_key' | 'user_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a PublicKey object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/reposts_of_me',
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
        'poll.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
        'place.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/search',
    sValidator(
      'query',
      type({
        query: type('string')
          .and(/^[\p{L}\p{M}\p{N}\p{Zs}_'’.@&"-]+$/u)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
          ),
        'next_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator(
      'query',
      type({
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/affiliates',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
          ),
        'pagination_token?': 'string',
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/blocking',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
          ),
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/blocking',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator('json', UsersIdBlockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/bookmarks',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
        'poll.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
        'place.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/bookmarks',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator('json', CreateUsersBookmarkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/bookmarks/folders',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/bookmarks/folders',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator('json', CreateUsersBookmarkFolderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/bookmarks/folders/:folder_id',
    sValidator('param', type({ id: UserIdSchema, folder_id: type('string').and(/^[0-9]{1,19}$/) })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/bookmarks/:tweet_id',
    sValidator('param', type({ id: UserIdSchema, tweet_id: PostIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/broadcasts',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator('query', type({ 'pagination_token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/broadcasts',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator('json', CreateUserBroadcastRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/broadcasts/:broadcast_id',
    sValidator(
      'param',
      type({ id: UserIdSchema, broadcast_id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/broadcasts/:broadcast_id',
    sValidator(
      'param',
      type({ id: UserIdSchema, broadcast_id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/users/:id/broadcasts/:broadcast_id/state',
    sValidator(
      'param',
      type({ id: UserIdSchema, broadcast_id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) }),
    ),
    sValidator('json', UpdateUserBroadcastStateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/users/:id/dm/block', sValidator('param', type({ id: UserIdSchema })), (c) => { throw new Error('Not implemented') })
  .post('/2/users/:id/dm/unblock', sValidator('param', type({ id: UserIdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/users/:id/followed_lists',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': 'string',
        'list.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'follower_count' | 'id' | 'member_count' | 'name' | 'private'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a List object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'owner_id'[]")
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/followed_lists',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator('json', FollowListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/followed_lists/:list_id',
    sValidator('param', type({ id: UserIdSchema, list_id: ListIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/followers',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
          ),
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/following',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
          ),
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/following',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator('json', FollowUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/liked_tweets',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 5 & number.integer <= 100',
          ),
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
        'poll.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
        'place.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/likes',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator('json', LikePostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/likes/:tweet_id',
    sValidator('param', type({ id: UserIdSchema, tweet_id: PostIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/list_memberships',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': 'string',
        'list.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'follower_count' | 'id' | 'member_count' | 'name' | 'private'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a List object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'owner_id'[]")
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/mentions',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 5 & number.integer <= 100',
          ),
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'since_id?': type('string').and(/^[0-9]{1,19}$/),
        'until_id?': type('string').and(/^[0-9]{1,19}$/),
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
        'poll.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
        'place.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/muting',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
          ),
        'pagination_token?': 'string',
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/muting',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator('json', MuteUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/owned_lists',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': 'string',
        'list.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'follower_count' | 'id' | 'member_count' | 'name' | 'private'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a List object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'owner_id'[]")
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/pinned_lists',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator(
      'query',
      type({
        'list.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'created_at' | 'description' | 'follower_count' | 'id' | 'member_count' | 'name' | 'private'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a List object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'owner_id'[]")
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/pinned_lists',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator('json', PinListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/pinned_lists/:list_id',
    sValidator('param', type({ id: UserIdSchema, list_id: ListIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/public_keys',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator(
      'query',
      type({
        'public_key.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'identity_public_key_signature' | 'juicebox_config' | 'public_key' | 'public_key_version' | 'signing_public_key' | 'user_id'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a PublicKey object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/public_keys',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator('json', AddUserPublicKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/retweets',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator('json', RepostPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/retweets/:source_tweet_id',
    sValidator(
      'param',
      type({ id: UserIdSchema, source_tweet_id: type('string').and(/^[0-9]{1,19}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/2/users/:id/sources', sValidator('param', type({ id: UserIdSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/2/users/:id/sources',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator('json', CreateUserSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/sources/:source_id',
    sValidator(
      'param',
      type({ id: UserIdSchema, source_id: type('string').and(/^[a-zA-Z0-9]{1,32}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/users/:id/sources/:source_id',
    sValidator(
      'param',
      type({ id: UserIdSchema, source_id: type('string').and(/^[a-zA-Z0-9]{1,32}$/) }),
    ),
    sValidator('json', UpdateUserSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/sources/:source_id',
    sValidator(
      'param',
      type({ id: UserIdSchema, source_id: type('string').and(/^[a-zA-Z0-9]{1,32}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/timelines/reverse_chronological',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'since_id?': type('string').and(/^[0-9]{1,19}$/),
        'until_id?': type('string').and(/^[0-9]{1,19}$/),
        'exclude?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'replies' | 'retweets'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
        'poll.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
        'place.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/tweets',
    sValidator('param', type({ id: UserIdSchema })),
    sValidator(
      'query',
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 5 & number.integer <= 100',
          ),
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'since_id?': type('string').and(/^[0-9]{1,19}$/),
        'until_id?': type('string').and(/^[0-9]{1,19}$/),
        'exclude?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'replies' | 'retweets'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'post.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Post object.'),
        'expansions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'user.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                type.enumerated(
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
                ),
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a User object.'),
        'media.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Media object.'),
        'poll.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Poll object.'),
        'place.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type(
                "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
              ).array(),
            )
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a Place object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:source_user_id/blocking/:target_user_id',
    sValidator('param', type({ source_user_id: UserIdSchema, target_user_id: UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:source_user_id/following/:target_user_id',
    sValidator('param', type({ source_user_id: UserIdSchema, target_user_id: UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:source_user_id/muting/:target_user_id',
    sValidator('param', type({ source_user_id: UserIdSchema, target_user_id: UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/webhooks',
    sValidator(
      'query',
      type({
        'webhook_config.fields?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type("'created_at' | 'id' | 'url' | 'valid'").array())
              .and(type('unknown[] >= 1'))
              .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          )
          .describe('The fields available for a WebhookConfig object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/webhooks', sValidator('json', CreateWebhooksRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/2/webhooks/replay', sValidator('json', CreateWebhookReplayJobRequestSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/2/webhooks/:webhook_id',
    sValidator('param', type({ webhook_id: type('string').and(/^[0-9]{1,19}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/webhooks/:webhook_id',
    sValidator('param', type({ webhook_id: type('string').and(/^[0-9]{1,19}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
