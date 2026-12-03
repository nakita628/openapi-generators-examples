import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ webhook_id: WebhookConfigIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/account_activity/webhooks/:webhook_id/subscriptions/all',
    sValidator('param', z.object({ webhook_id: WebhookConfigIdSchema })),
    sValidator('json', CreateAccountActivitySubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/account_activity/webhooks/:webhook_id/subscriptions/all/list',
    sValidator('param', z.object({ webhook_id: WebhookConfigIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/account_activity/webhooks/:webhook_id/subscriptions/:user_id/all',
    sValidator('param', z.object({ webhook_id: WebhookConfigIdSchema, user_id: UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/activity/stream',
    sValidator(
      'query',
      z.object({
        backfill_minutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(5),
          )
          .exactOptional(),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/activity/subscriptions',
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(1000)
          .exactOptional(),
        pagination_token: z.string().min(16).exactOptional(),
        user_id: UserIdSchema.exactOptional(),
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
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(z.string().regex(/^[0-9]{1,19}$/))
            .min(1)
            .max(100),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/activity/subscriptions/:subscription_id',
    sValidator('param', z.object({ subscription_id: z.string().regex(/^[0-9]{1,19}$/) })),
    sValidator('json', UpdateActivitySubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/activity/subscriptions/:subscription_id',
    sValidator('param', z.object({ subscription_id: z.string().regex(/^[0-9]{1,19}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/articles/draft', sValidator('json', ArticleCreateDraftRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/2/articles/:article_id/publish',
    sValidator('param', z.object({ article_id: z.string().regex(/^[0-9]{1,19}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/bots',
    sValidator(
      'query',
      z.object({
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/bots', sValidator('json', CreateBotRequestSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/2/bots/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9]{1,19}$/) })),
    sValidator('json', UpdateBotRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/bots/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9]{1,19}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/bots/:id/token',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9]{1,19}$/) })),
    sValidator('json', RotateBotTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/bots/:id/token',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9]{1,19}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/broadcasts',
    sValidator(
      'query',
      z.object({
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.string().regex(/^[a-zA-Z0-9]{1,24}$/))
              .min(1)
              .max(100),
          )
          .exactOptional(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        'broadcast.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Broadcast object.' })
          .exactOptional(),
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
      z.object({
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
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
    sValidator('param', z.object({ user_id: z.string().regex(/^[1-9][0-9]{0,18}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/broadcasts/chat/mutes',
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        'broadcast_chat_mute.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.literal('end_at_ms'))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a BroadcastChatMute object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.literal('user_id'))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/broadcasts/chat/mutes', sValidator('json', MuteChatUserRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/2/broadcasts/chat/mutes/:user_id',
    sValidator('param', z.object({ user_id: z.string().regex(/^[1-9][0-9]{0,18}$/) })),
    sValidator(
      'query',
      z.object({
        broadcast_id: z
          .string()
          .regex(/^[a-zA-Z0-9]{1,24}$/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/broadcasts/scheduled',
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .exactOptional(),
        oldest_start_time: z.string().exactOptional(),
        newest_start_time: z.string().exactOptional(),
        pagination_token: z.string().exactOptional(),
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
    sValidator('param', z.object({ id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/broadcasts/scheduled/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) })),
    sValidator('json', UpdateScheduledBroadcastRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/broadcasts/scheduled/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) })),
    sValidator('query', z.object({ roll_forward: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/broadcasts/scheduled/:id/live',
    sValidator('param', z.object({ id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/broadcasts/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) })),
    sValidator(
      'query',
      z.object({
        'broadcast.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Broadcast object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/broadcasts/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) })),
    sValidator('json', UpdateBroadcastRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/broadcasts/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/broadcasts/:id/chat',
    sValidator('param', z.object({ id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) })),
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(200),
          )
          .default(100)
          .exactOptional(),
        pagination_token: z.string().exactOptional(),
        'broadcast_chat_message.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a BroadcastChatMessage object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.literal('author_id'))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/broadcasts/:id/chat',
    sValidator('param', z.object({ id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) })),
    sValidator('json', SendBroadcastChatRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/broadcasts/:id/chat/mutes',
    sValidator('param', z.object({ id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) })),
    sValidator('json', MuteBroadcastChatUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/broadcasts/:id/chat/mutes/:user_id',
    sValidator(
      'param',
      z.object({
        id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/),
        user_id: z.string().regex(/^[1-9][0-9]{0,18}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/broadcasts/:id/chat/:message_id',
    sValidator(
      'param',
      z.object({
        id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/),
        message_id: z.string().regex(/^[0-9]{1,19}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/broadcasts/:id/state',
    sValidator('param', z.object({ id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) })),
    sValidator('json', UpdateBroadcastStateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/calls', sValidator('json', CreateCallRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/calls/scheduled',
    sValidator(
      'query',
      z.object({
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .exactOptional(),
        'scheduled_call.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a ScheduledCall object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['call_id', 'invitees', 'organizer_id']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'call.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'conversation_id',
                  'created_at',
                  'id',
                  'join_policy',
                  'join_url',
                  'participant_count',
                  'title',
                  'viewer_may_join',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Call object.' })
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/calls/scheduled', sValidator('json', ScheduleCallRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/calls/scheduled/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9]{1,19}$/) })),
    sValidator(
      'query',
      z.object({
        'scheduled_call.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a ScheduledCall object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['call_id', 'invitees', 'organizer_id']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'call.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'conversation_id',
                  'created_at',
                  'id',
                  'join_policy',
                  'join_url',
                  'participant_count',
                  'title',
                  'viewer_may_join',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Call object.' })
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/calls/scheduled/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9]{1,19}$/) })),
    sValidator('json', UpdateScheduledCallRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/calls/scheduled/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9]{1,19}$/) })),
    sValidator(
      'query',
      z.object({
        scope: z.enum(['all', 'this', 'this_and_following']).exactOptional(),
        occurrence_start_time: z.iso.datetime({ offset: true }).exactOptional(),
        notify_invitees: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/calls/scheduled/:id/rsvp',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9]{1,19}$/) })),
    sValidator('json', RespondToScheduledCallRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/calls/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[A-Za-z0-9_-]{1,64}$/) })),
    sValidator(
      'query',
      z.object({
        'call.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'conversation_id',
                  'created_at',
                  'id',
                  'join_policy',
                  'join_url',
                  'participant_count',
                  'title',
                  'viewer_may_join',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Call object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.literal('host_id'))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/calls/:id/join',
    sValidator('param', z.object({ id: z.string().regex(/^[A-Za-z0-9_-]{1,64}$/) })),
    sValidator('json', JoinCallRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/calls/:id/leave',
    sValidator('param', z.object({ id: z.string().regex(/^[A-Za-z0-9_-]{1,64}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/conversations',
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(200)
          .exactOptional(),
        pagination_token: z.string().exactOptional(),
        unread_only: z.stringbool().default(false).exactOptional(),
        type: z.enum(['direct', 'group']).exactOptional(),
        is_archived: z.stringbool().exactOptional(),
        is_muted: z.stringbool().exactOptional(),
        participant_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.string().regex(/^[0-9]{1,19}$/))
              .min(1)
              .max(10)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        participant_query: z.string().min(1).max(50).exactOptional(),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        'chat_conversation.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a ChatConversation object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['admin_ids', 'member_ids', 'participant_ids']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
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
      z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator(
      'query',
      z.object({
        'chat_conversation.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a ChatConversation object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['admin_ids', 'member_ids', 'participant_ids']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/chat/conversations/:id',
    sValidator('param', z.object({ id: z.string().regex(/^g[0-9]{1,19}$/) })),
    sValidator('json', UpdateChatGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/chat/conversations/:id',
    sValidator(
      'param',
      z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator('json', DeleteChatConversationLegacyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/conversations/:id/admin_requests',
    sValidator('param', z.object({ id: z.string().regex(/^g[0-9]{1,19}$/) })),
    sValidator(
      'query',
      z.object({
        pagination_token: z.string().exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/admin_requests',
    sValidator('param', z.object({ id: z.string().regex(/^g[0-9]{1,19}$/) })),
    sValidator('json', CreateChatGroupAdminRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/admin_requests/:user_id/approve',
    sValidator(
      'param',
      z.object({
        id: z.string().regex(/^g[0-9]{1,19}$/),
        user_id: z.string().regex(/^[0-9]{1,19}$/),
      }),
    ),
    sValidator('json', ApproveChatGroupAdminRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/admin_requests/:user_id/reject',
    sValidator(
      'param',
      z.object({
        id: z.string().regex(/^g[0-9]{1,19}$/),
        user_id: z.string().regex(/^[0-9]{1,19}$/),
      }),
    ),
    sValidator('json', RejectChatGroupAdminRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/chat/conversations/:id/admin_settings',
    sValidator('param', z.object({ id: z.string().regex(/^g[0-9]{1,19}$/) })),
    sValidator('json', UpdateChatGroupAdminSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/admins',
    sValidator('param', z.object({ id: z.string().regex(/^g[0-9]{1,19}$/) })),
    sValidator('json', AddChatGroupAdminsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/admins/remove',
    sValidator('param', z.object({ id: z.string().regex(/^g[0-9]{1,19}$/) })),
    sValidator('json', RemoveChatGroupAdminsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/archive',
    sValidator(
      'param',
      z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator('json', ArchiveChatConversationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/chat/conversations/:id/archive',
    sValidator(
      'param',
      z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator('json', UnarchiveChatConversationLegacyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/delete',
    sValidator(
      'param',
      z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator('json', DeleteChatConversationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/conversations/:id/events',
    sValidator(
      'param',
      z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        pagination_token: z.string().exactOptional(),
        'chat_message_event.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a ChatMessageEvent object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/invite',
    sValidator('param', z.object({ id: z.string().regex(/^g[0-9]{1,19}$/) })),
    sValidator('json', EnableChatGroupInviteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/invite/disable',
    sValidator('param', z.object({ id: z.string().regex(/^g[0-9]{1,19}$/) })),
    sValidator('json', DisableChatGroupInviteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/conversations/:id/invites/:token',
    sValidator(
      'param',
      z.object({
        id: z.string().regex(/^g[0-9]{1,19}$/),
        token: z.string().regex(/^[A-Za-z0-9_-]{10}$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        'chat_group_invite.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a ChatGroupInvite object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/join_requests',
    sValidator('param', z.object({ id: z.string().regex(/^g[0-9]{1,19}$/) })),
    sValidator('json', CreateChatGroupJoinRequestRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/join_requests/reject',
    sValidator('param', z.object({ id: z.string().regex(/^g[0-9]{1,19}$/) })),
    sValidator('json', RejectChatGroupJoinRequestsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/keys',
    sValidator(
      'param',
      z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator('json', AddConversationKeysRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/members',
    sValidator(
      'param',
      z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator('json', AddChatGroupMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/members/remove',
    sValidator(
      'param',
      z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator('json', RemoveChatGroupMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/chat/conversations/:id/message_ttl',
    sValidator(
      'param',
      z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator('json', UpdateChatConversationMessageTtlRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/message_ttl/remove',
    sValidator(
      'param',
      z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator('json', DeleteChatConversationMessageTtlRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/messages',
    sValidator(
      'param',
      z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator('json', SendChatMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/messages/delete',
    sValidator(
      'param',
      z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator('json', DeleteChatMessagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/mute',
    sValidator(
      'param',
      z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator('json', MuteChatConversationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/conversations/:id/pinned_messages',
    sValidator(
      'param',
      z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator(
      'query',
      z.object({
        pagination_token: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .exactOptional(),
        'chat_pinned_message.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.literal('encoded_event'))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a ChatPinnedMessage object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/read',
    sValidator(
      'param',
      z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator('json', MarkChatConversationReadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/chat/conversations/:id/screen_capture',
    sValidator(
      'param',
      z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator('json', UpdateChatConversationScreenCaptureRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/typing',
    sValidator(
      'param',
      z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/unarchive',
    sValidator(
      'param',
      z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator('json', UnarchiveChatConversationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/unmute',
    sValidator(
      'param',
      z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
    ),
    sValidator('json', UnmuteChatConversationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/conversations/:id/unread',
    sValidator(
      'param',
      z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }),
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ChatMediaUploadAppendRequestSchema),
    sValidator(
      'form',
      z.strictObject({
        conversation_id: z
          .string()
          .meta({ description: 'The XChat conversation the upload belongs to.' }),
        media: z
          .union([z.file(), z.string()])
          .meta({
            description:
              'The media segment bytes: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
          }),
        media_hash_key: z
          .string()
          .meta({ description: 'The media hash key returned by the initialize step.' }),
        segment_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(999),
          )
          .meta({ description: 'The index of this segment in the upload sequence.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/media/upload/:id/finalize',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9]{1,19}$/) })),
    sValidator('json', ChatMediaUploadFinalizeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/media/:id/:media_hash_key',
    sValidator(
      'param',
      z.object({
        id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        media_hash_key: z.string().regex(/^[a-zA-Z0-9]{1,50}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/message_requests',
    sValidator(
      'query',
      z.object({
        inbox_type: z.enum(['you_may_know', 'low_quality']).default('you_may_know').exactOptional(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(50),
          )
          .default(10)
          .exactOptional(),
        pagination_token: z
          .string()
          .regex(/^[0-9]{1,10}$/)
          .exactOptional(),
        'chat_message_request.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'conversation_id',
                  'conversation_key_events',
                  'encoded_message_create_event',
                  'has_more_events',
                  'message_events',
                  'sender_id',
                  'sender_recently_modified_profile',
                  'social_proof_user_ids',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a ChatMessageRequest object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/message_requests/:id',
    sValidator(
      'param',
      z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19})$/) }),
    ),
    sValidator(
      'query',
      z.object({
        'chat_message_request_detail.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'conversation_id',
                  'conversation_key_events',
                  'has_more_events',
                  'message_events',
                  'message_request_state',
                  'participant_id',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a ChatMessageRequestDetail object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/chat/message_requests/:id/accept',
    sValidator(
      'param',
      z.object({ id: z.string().regex(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19})$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/chat/settings',
    sValidator(
      'query',
      z.object({
        'chat_settings.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'allow_dms_from',
                  'always_allow_dms_from_subscribers',
                  'av_settings',
                  'dm_quality_filter',
                  'dm_receipt_settings',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a ChatSettings object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/2/chat/settings', sValidator('json', UpdateChatSettingsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/communities/search',
    sValidator(
      'query',
      z.object({
        query: z.string().min(1).max(4096),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(10).max(100),
          )
          .default(10)
          .exactOptional(),
        next_token: z.string().min(1).exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        'community.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'access',
                  'created_at',
                  'description',
                  'id',
                  'join_policy',
                  'member_count',
                  'name',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Community object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/communities/:id',
    sValidator('param', z.object({ id: CommunityIdSchema })),
    sValidator(
      'query',
      z.object({
        'community.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'access',
                  'created_at',
                  'description',
                  'id',
                  'join_policy',
                  'member_count',
                  'name',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Community object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/compliance/jobs',
    sValidator(
      'query',
      z.object({
        type: z.enum(['tweets', 'users']),
        status: z.enum(['created', 'in_progress', 'failed', 'complete']).exactOptional(),
        'compliance_job.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a ComplianceJob object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/compliance/jobs',
    sValidator(
      'query',
      z.object({
        'compliance_job.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a ComplianceJob object.' })
          .exactOptional(),
      }),
    ),
    sValidator('json', CreateComplianceJobsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/compliance/jobs/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9]{1,19}$/) })),
    sValidator(
      'query',
      z.object({
        'compliance_job.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a ComplianceJob object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/compliance/jobs/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9]{1,19}$/) })),
    sValidator(
      'query',
      z.object({
        'compliance_job.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a ComplianceJob object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/compliance/jobs/:id/download',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9]{1,19}$/) })),
    sValidator(
      'query',
      z.object({
        token: z.string(),
        'compliance_job.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a ComplianceJob object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/compliance/jobs/:id/upload',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9]{1,19}$/) })),
    sValidator(
      'query',
      z.object({
        token: z.string(),
        'compliance_job.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a ComplianceJob object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/connections',
    sValidator(
      'query',
      z.object({
        status: z.enum(['active', 'inactive', 'all']).default('active').exactOptional(),
        endpoints: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        pagination_token: z.string().exactOptional(),
        'connection.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'client_ip',
                  'connected_at',
                  'disconnect_reason',
                  'disconnected_at',
                  'endpoint_name',
                  'id',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Connection object.' })
          .exactOptional(),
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
      z.object({
        endpoint_id: z.enum([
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/dm_conversations',
    sValidator('json', CreateDirectMessagesConversationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_conversations/media/:dm_id/:media_id/:resource_id',
    sValidator(
      'param',
      z.object({ dm_id: z.string(), media_id: z.string(), resource_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_conversations/with/:participant_id/dm_events',
    sValidator('param', z.object({ participant_id: z.string().regex(/^[0-9]{1,19}$/) })),
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        pagination_token: z.string().min(16).exactOptional(),
        event_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .default(['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'])
          .exactOptional(),
        'dm_event.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'attachments',
                  'created_at',
                  'dm_conversation_id',
                  'entities',
                  'event_type',
                  'id',
                  'text',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a DmEvent object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'attachments.media_keys',
                  'attachments.media_keys',
                  'participant_ids',
                  'referenced_posts',
                  'sender_id',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/dm_conversations/with/:participant_id/messages',
    sValidator('param', z.object({ participant_id: z.string().regex(/^[0-9]{1,19}$/) })),
    sValidator('json', CreateDirectMessagesByParticipantIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/dm_conversations/:dm_conversation_id/messages',
    sValidator('param', z.object({ dm_conversation_id: z.string() })),
    sValidator('json', CreateDirectMessagesByConversationIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_conversations/:id/dm_events',
    sValidator(
      'param',
      z.object({ id: z.string().regex(/^([0-9]{1,19}-[0-9]{1,19}|[0-9]{15,19})$/) }),
    ),
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        pagination_token: z.string().min(16).exactOptional(),
        event_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .default(['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'])
          .exactOptional(),
        'dm_event.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'attachments',
                  'created_at',
                  'dm_conversation_id',
                  'entities',
                  'event_type',
                  'id',
                  'text',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a DmEvent object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'attachments.media_keys',
                  'attachments.media_keys',
                  'participant_ids',
                  'referenced_posts',
                  'sender_id',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_events',
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        pagination_token: z.string().min(16).exactOptional(),
        event_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .default(['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'])
          .exactOptional(),
        'dm_event.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'attachments',
                  'created_at',
                  'dm_conversation_id',
                  'entities',
                  'event_type',
                  'id',
                  'text',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a DmEvent object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'attachments.media_keys',
                  'attachments.media_keys',
                  'participant_ids',
                  'referenced_posts',
                  'sender_id',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/dm_events/:event_id',
    sValidator('param', z.object({ event_id: z.string().regex(/^[0-9]{1,19}$/) })),
    sValidator(
      'query',
      z.object({
        'dm_event.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'attachments',
                  'created_at',
                  'dm_conversation_id',
                  'entities',
                  'event_type',
                  'id',
                  'text',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a DmEvent object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'attachments.media_keys',
                  'attachments.media_keys',
                  'participant_ids',
                  'referenced_posts',
                  'sender_id',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/dm_events/:event_id',
    sValidator('param', z.object({ event_id: z.string().regex(/^[0-9]{1,19}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/likes/compliance/stream',
    sValidator(
      'query',
      z.object({
        backfill_minutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(5),
          )
          .exactOptional(),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/likes/firehose/stream',
    sValidator(
      'query',
      z.object({
        backfill_minutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(5),
          )
          .exactOptional(),
        partition: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(20),
        ),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        'like_with_tweet_author.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'attachments_media_keys',
                  'created_at',
                  'id',
                  'liked_tweet_author_id',
                  'liked_tweet_id',
                  'timestamp_ms',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['attachments.media_keys', 'liked_tweet_author_id', 'liked_tweet_id']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/likes/sample10/stream',
    sValidator(
      'query',
      z.object({
        backfill_minutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(5),
          )
          .exactOptional(),
        partition: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(2),
        ),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        'like_with_tweet_author.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'attachments_media_keys',
                  'created_at',
                  'id',
                  'liked_tweet_author_id',
                  'liked_tweet_id',
                  'timestamp_ms',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['attachments.media_keys', 'liked_tweet_author_id', 'liked_tweet_id']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/lists', sValidator('json', CreateListsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/lists/:id',
    sValidator('param', z.object({ id: ListIdSchema })),
    sValidator(
      'query',
      z.object({
        'list.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'created_at',
                  'description',
                  'follower_count',
                  'id',
                  'member_count',
                  'name',
                  'private',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a List object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.literal('owner_id'))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/lists/:id',
    sValidator('param', z.object({ id: ListIdSchema })),
    sValidator('json', UpdateListsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/2/lists/:id', sValidator('param', z.object({ id: ListIdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/lists/:id/followers',
    sValidator('param', z.object({ id: ListIdSchema })),
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        pagination_token: z.string().exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/lists/:id/members',
    sValidator('param', z.object({ id: ListIdSchema })),
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        pagination_token: z.string().exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/lists/:id/members',
    sValidator('param', z.object({ id: ListIdSchema })),
    sValidator('json', AddListsMemberRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/lists/:id/members/:user_id',
    sValidator('param', z.object({ id: ListIdSchema, user_id: UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/lists/:id/tweets',
    sValidator('param', z.object({ id: ListIdSchema })),
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Poll object.' })
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Place object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/media',
    sValidator(
      'query',
      z.object({
        media_keys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(z.string().regex(/^([0-9]+)_([0-9]+)$/))
            .min(1)
            .max(100),
        ),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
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
    sValidator('param', z.object({ program_id: z.string().regex(/^[A-Za-z0-9_-]{1,64}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/media/amplify/programs/:program_id/posts',
    sValidator('param', z.object({ program_id: z.string().regex(/^[A-Za-z0-9_-]{1,64}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/media/analytics',
    sValidator(
      'query',
      z.object({
        media_keys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(z.string().regex(/^([0-9]+)_([0-9]+)$/))
            .min(1)
            .max(100),
        ),
        start_time: z.iso.datetime({ offset: true }),
        end_time: z.iso.datetime({ offset: true }),
        granularity: z.enum(['hourly', 'daily', 'total']).default('daily').exactOptional(),
        'media_analytics.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a MediaAnalytics object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/media/library', sValidator('json', AddMediaToLibraryRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/media/library/categories',
    sValidator(
      'query',
      z.object({
        lang: z
          .string()
          .regex(/^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*$/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/media/library/:media_key',
    sValidator('param', z.object({ media_key: z.string().regex(/^[0-9]+_[0-9]+$/) })),
    sValidator('json', UpdateMediaInLibraryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/media/library/:media_key',
    sValidator('param', z.object({ media_key: z.string().regex(/^[0-9]+_[0-9]+$/) })),
    sValidator('json', RemoveMediaFromLibraryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/media/metadata', sValidator('json', CreateMediaMetadataRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/2/media/subtitles', sValidator('json', CreateMediaSubtitlesRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/2/media/subtitles', sValidator('json', DeleteMediaSubtitlesRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/media/upload',
    sValidator(
      'query',
      z.object({ media_id: MediaIdSchema, command: z.literal('STATUS').exactOptional() }),
    ),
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
    sValidator('param', z.object({ id: z.string().regex(/^[0-9]{1,19}$/) })),
    sValidator('json', AppendMediaUploadRequestSchema),
    sValidator(
      'form',
      z.strictObject({
        media: z
          .union([z.file(), z.string()])
          .meta({
            description:
              'One segment of the file: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
          }),
        segment_index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9999),
          )
          .meta({ description: "The segment's position in the file, counting from 0." }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/media/upload/:id/finalize',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9]{1,19}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/media/:media_key',
    sValidator('param', z.object({ media_key: z.string().regex(/^([0-9]+)_([0-9]+)$/) })),
    sValidator(
      'query',
      z.object({
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/news/search',
    sValidator(
      'query',
      z.object({
        query: z.string().min(1).max(2048),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        max_age_hours: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(720),
          )
          .default(168)
          .exactOptional(),
        'news.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a News object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/news/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9]{1,19}$/) })),
    sValidator(
      'query',
      z.object({
        'news.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a News object.' })
          .exactOptional(),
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
      z.object({
        test_mode: z.stringbool(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        pagination_token: z.string().exactOptional(),
        'note.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['id', 'info', 'scoring_status', 'status', 'test_result']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Note object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/notes/search/posts_eligible_for_notes',
    sValidator(
      'query',
      z.object({
        test_mode: z.stringbool(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        pagination_token: z.string().exactOptional(),
        post_selection: z.string().exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Poll object.' })
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Place object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/2/notes/:id', sValidator('param', z.object({ id: NoteIdSchema })), (c) => { throw new Error('Not implemented') })
  .get('/2/openapi.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/2/posts/drafts',
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        pagination_token: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/posts/drafts', sValidator('json', CreatePostDraftRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/2/posts/drafts/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9]{1,19}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/2/region', (c) => { throw new Error('Not implemented') })
  .get('/2/sources', (c) => { throw new Error('Not implemented') })
  .post('/2/sources', sValidator('json', CreateSourceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/2/sources/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/2/sources/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', UpdateSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/2/sources/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/2/sources/:id/stream_key', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/spaces',
    sValidator(
      'query',
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(z.string().regex(/^[a-zA-Z0-9]{1,24}$/))
            .min(1)
            .max(100),
        ),
        'space.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Space object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum(['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'topic.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['description', 'id', 'name']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Topic object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/by/creator_ids',
    sValidator(
      'query',
      z.object({
        user_ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(z.string().regex(/^[0-9]{1,19}$/))
            .min(1)
            .max(100),
        ),
        'space.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Space object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum(['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'topic.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['description', 'id', 'name']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Topic object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/search',
    sValidator(
      'query',
      z.object({
        query: z.string().min(1).max(2048),
        state: z.enum(['live', 'scheduled', 'all']).default('all').exactOptional(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        'space.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Space object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum(['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'topic.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['description', 'id', 'name']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Topic object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) })),
    sValidator(
      'query',
      z.object({
        'space.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Space object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum(['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'topic.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['description', 'id', 'name']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Topic object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/:id/buyers',
    sValidator('param', z.object({ id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) })),
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        pagination_token: z.string().min(16).exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/spaces/:id/tweets',
    sValidator('param', z.object({ id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) })),
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        pagination_token: z.string().exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Poll object.' })
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Place object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/trends/by/woeid/:woeid',
    sValidator(
      'param',
      z.object({
        woeid: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        max_trends: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(50),
          )
          .default(20)
          .exactOptional(),
        'trend.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['trend_name', 'tweet_count']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Trend object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/trends/locations',
    sValidator(
      'query',
      z.object({
        'trend_location.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum(['country', 'country_code', 'name', 'parent_id', 'place_type', 'woeid']),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a TrendLocation object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets',
    sValidator(
      'query',
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(PostIdSchema).min(1).max(100),
        ),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Poll object.' })
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Place object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/tweets', sValidator('json', CreatePostsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/tweets/analytics',
    sValidator(
      'query',
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AnalyticsIdSchema).min(1).max(100),
        ),
        start_time: z.iso.datetime({ offset: true }),
        end_time: z.iso.datetime({ offset: true }),
        granularity: z
          .enum(['hourly', 'weekly', 'daily', 'total'])
          .default('total')
          .exactOptional(),
        'analytics.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Analytics object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/compliance/stream',
    sValidator(
      'query',
      z.object({
        backfill_minutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(5),
          )
          .exactOptional(),
        partition: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(4),
        ),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/counts/all',
    sValidator(
      'query',
      z.object({
        query: z.string().min(1).max(4096),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        since_id: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .exactOptional(),
        until_id: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .exactOptional(),
        next_token: z.string().min(1).exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        granularity: z.enum(['minute', 'hour', 'day']).default('hour').exactOptional(),
        'search_count.fields': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/counts/recent',
    sValidator(
      'query',
      z.object({
        query: z.string().min(1).max(4096),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        since_id: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .exactOptional(),
        until_id: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .exactOptional(),
        next_token: z.string().min(1).exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        granularity: z.enum(['minute', 'hour', 'day']).default('hour').exactOptional(),
        'search_count.fields': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/firehose/stream',
    sValidator(
      'query',
      z.object({
        backfill_minutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(5),
          )
          .exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        partition: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(20),
        ),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/firehose/stream/lang/en',
    sValidator(
      'query',
      z.object({
        backfill_minutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(5),
          )
          .exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        partition: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(8),
        ),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/firehose/stream/lang/ja',
    sValidator(
      'query',
      z.object({
        backfill_minutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(5),
          )
          .exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        partition: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(2),
        ),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/firehose/stream/lang/ko',
    sValidator(
      'query',
      z.object({
        backfill_minutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(5),
          )
          .exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        partition: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(2),
        ),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/firehose/stream/lang/pt',
    sValidator(
      'query',
      z.object({
        backfill_minutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(5),
          )
          .exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        partition: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(2),
        ),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/label/stream',
    sValidator(
      'query',
      z.object({
        backfill_minutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(5),
          )
          .exactOptional(),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/sample/stream',
    sValidator(
      'query',
      z.object({
        backfill_minutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(5),
          )
          .exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/sample10/stream',
    sValidator(
      'query',
      z.object({
        backfill_minutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(5),
          )
          .exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        partition: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(2),
        ),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/all',
    sValidator(
      'query',
      z.object({
        query: z.string().min(1).max(4096),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        since_id: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .exactOptional(),
        until_id: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .exactOptional(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(10).max(500),
          )
          .default(10)
          .exactOptional(),
        next_token: z.string().min(1).exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        sort_order: z.enum(['recency', 'relevancy']).exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Poll object.' })
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Place object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/recent',
    sValidator(
      'query',
      z.object({
        query: z.string().min(1).max(4096),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(10).max(100),
          )
          .default(10)
          .exactOptional(),
        next_token: z.string().min(1).exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        since_id: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .exactOptional(),
        until_id: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .exactOptional(),
        sort_order: z.enum(['recency', 'relevancy']).exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Poll object.' })
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Place object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/stream',
    sValidator(
      'query',
      z.object({
        backfill_minutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(5),
          )
          .exactOptional(),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        'tweet.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/stream/rules',
    sValidator(
      'query',
      z.object({
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().regex(/^[0-9]{1,19}$/)).max(1000),
          )
          .exactOptional(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(1000)
          .exactOptional(),
        pagination_token: z.string().length(16).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/tweets/search/stream/rules',
    sValidator(
      'query',
      z.object({
        dry_run: z.stringbool().exactOptional(),
        delete_all: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', UpdateRulesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/search/stream/rules/counts',
    sValidator('query', z.object({ 'rules_count.fields': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/2/tweets/search/webhooks', (c) => { throw new Error('Not implemented') })
  .post(
    '/2/tweets/search/webhooks/:webhook_id',
    sValidator('param', z.object({ webhook_id: z.string().regex(/^[0-9]{1,19}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/tweets/search/webhooks/:webhook_id',
    sValidator('param', z.object({ webhook_id: z.string().regex(/^[0-9]{1,19}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/:id',
    sValidator('param', z.object({ id: PostIdSchema })),
    sValidator(
      'query',
      z.object({
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Poll object.' })
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Place object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/2/tweets/:id', sValidator('param', z.object({ id: PostIdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/tweets/:id/liking_users',
    sValidator('param', z.object({ id: PostIdSchema })),
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/:id/quote_tweets',
    sValidator('param', z.object({ id: PostIdSchema })),
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(10).max(100),
          )
          .default(10)
          .exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['replies', 'retweets']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Poll object.' })
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Place object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/:id/retweeted_by',
    sValidator('param', z.object({ id: PostIdSchema })),
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/tweets/:id/retweets',
    sValidator('param', z.object({ id: PostIdSchema })),
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Poll object.' })
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Place object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/tweets/:tweet_id/hidden',
    sValidator('param', z.object({ tweet_id: PostIdSchema })),
    sValidator('json', HidePostsReplyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/2/usage/credits', (c) => { throw new Error('Not implemented') })
  .get(
    '/2/usage/tweets',
    sValidator(
      'query',
      z.object({
        days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(90),
          )
          .default(7)
          .exactOptional(),
        'usage.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'cap_reset_day',
                  'daily_client_app_usage',
                  'daily_project_usage',
                  'project_cap',
                  'project_id',
                  'project_usage',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Usage object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users',
    sValidator(
      'query',
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(UserIdSchema).min(1).max(100),
        ),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/by',
    sValidator(
      'query',
      z.object({
        usernames: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(z.string().regex(/^[A-Za-z0-9_]{1,15}$/))
            .min(1)
            .max(100),
        ),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/by/username/:username',
    sValidator('param', z.object({ username: z.string().regex(/^[A-Za-z0-9_]{1,15}$/) })),
    sValidator(
      'query',
      z.object({
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/compliance/stream',
    sValidator(
      'query',
      z.object({
        backfill_minutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(5),
          )
          .exactOptional(),
        partition: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(4),
        ),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/me',
    sValidator(
      'query',
      z.object({
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/me/followers',
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .exactOptional(),
        pagination_token: z.string().min(16).exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/me/following',
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .exactOptional(),
        pagination_token: z.string().min(16).exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/personalized_trends',
    sValidator(
      'query',
      z.object({
        'personalized_trend.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['category', 'post_count', 'trend_name', 'trending_since']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a PersonalizedTrend object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/public_keys',
    sValidator(
      'query',
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(PublicKeyIdSchema).min(1).max(100),
        ),
        'public_key.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'identity_public_key_signature',
                  'juicebox_config',
                  'public_key',
                  'public_key_version',
                  'signing_public_key',
                  'user_id',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a PublicKey object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/reposts_of_me',
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Poll object.' })
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Place object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/search',
    sValidator(
      'query',
      z.object({
        query: z
          .string()
          .regex(/^[\p{L}\p{M}\p{N}\p{Zs}_'’.@&"-]+$/u)
          .max(50),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        next_token: z.string().min(1).exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id',
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator(
      'query',
      z.object({
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/affiliates',
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .exactOptional(),
        pagination_token: z.string().exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/blocking',
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .exactOptional(),
        pagination_token: z.string().min(16).exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/blocking',
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator('json', UsersIdBlockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/bookmarks',
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Poll object.' })
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Place object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/bookmarks',
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator('json', CreateUsersBookmarkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/bookmarks/folders',
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/bookmarks/folders',
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator('json', CreateUsersBookmarkFolderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/bookmarks/folders/:folder_id',
    sValidator(
      'param',
      z.object({ id: UserIdSchema, folder_id: z.string().regex(/^[0-9]{1,19}$/) }),
    ),
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .exactOptional(),
        pagination_token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/bookmarks/:tweet_id',
    sValidator('param', z.object({ id: UserIdSchema, tweet_id: PostIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/broadcasts',
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator('query', z.object({ pagination_token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/broadcasts',
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator('json', CreateUserBroadcastRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/broadcasts/:broadcast_id',
    sValidator(
      'param',
      z.object({ id: UserIdSchema, broadcast_id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/broadcasts/:broadcast_id',
    sValidator(
      'param',
      z.object({ id: UserIdSchema, broadcast_id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/users/:id/broadcasts/:broadcast_id/state',
    sValidator(
      'param',
      z.object({ id: UserIdSchema, broadcast_id: z.string().regex(/^[a-zA-Z0-9]{1,24}$/) }),
    ),
    sValidator('json', UpdateUserBroadcastStateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/users/:id/dm/block', sValidator('param', z.object({ id: UserIdSchema })), (c) => { throw new Error('Not implemented') })
  .post('/2/users/:id/dm/unblock', sValidator('param', z.object({ id: UserIdSchema })), (c) => { throw new Error('Not implemented') })
  .get(
    '/2/users/:id/followed_lists',
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        pagination_token: z.string().exactOptional(),
        'list.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'created_at',
                  'description',
                  'follower_count',
                  'id',
                  'member_count',
                  'name',
                  'private',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a List object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.literal('owner_id'))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/followed_lists',
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator('json', FollowListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/followed_lists/:list_id',
    sValidator('param', z.object({ id: UserIdSchema, list_id: ListIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/followers',
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .exactOptional(),
        pagination_token: z.string().min(16).exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/following',
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .exactOptional(),
        pagination_token: z.string().min(16).exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/following',
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator('json', FollowUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/liked_tweets',
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(5).max(100),
          )
          .exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Poll object.' })
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Place object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/likes',
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator('json', LikePostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/likes/:tweet_id',
    sValidator('param', z.object({ id: UserIdSchema, tweet_id: PostIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/list_memberships',
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        pagination_token: z.string().exactOptional(),
        'list.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'created_at',
                  'description',
                  'follower_count',
                  'id',
                  'member_count',
                  'name',
                  'private',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a List object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.literal('owner_id'))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/mentions',
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(5).max(100),
          )
          .exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        since_id: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .exactOptional(),
        until_id: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Poll object.' })
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Place object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/muting',
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        pagination_token: z.string().exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['affiliation', 'most_recent_post_id', 'pinned_post_id']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/muting',
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator('json', MuteUserRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/owned_lists',
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        pagination_token: z.string().exactOptional(),
        'list.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'created_at',
                  'description',
                  'follower_count',
                  'id',
                  'member_count',
                  'name',
                  'private',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a List object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.literal('owner_id'))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/pinned_lists',
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator(
      'query',
      z.object({
        'list.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'created_at',
                  'description',
                  'follower_count',
                  'id',
                  'member_count',
                  'name',
                  'private',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a List object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.literal('owner_id'))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/pinned_lists',
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator('json', PinListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/pinned_lists/:list_id',
    sValidator('param', z.object({ id: UserIdSchema, list_id: ListIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/public_keys',
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator(
      'query',
      z.object({
        'public_key.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'identity_public_key_signature',
                  'juicebox_config',
                  'public_key',
                  'public_key_version',
                  'signing_public_key',
                  'user_id',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a PublicKey object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/public_keys',
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator('json', AddUserPublicKeyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/2/users/:id/retweets',
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator('json', RepostPostRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/retweets/:source_tweet_id',
    sValidator(
      'param',
      z.object({ id: UserIdSchema, source_tweet_id: z.string().regex(/^[0-9]{1,19}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/2/users/:id/sources', sValidator('param', z.object({ id: UserIdSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/2/users/:id/sources',
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator('json', CreateUserSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/sources/:source_id',
    sValidator(
      'param',
      z.object({ id: UserIdSchema, source_id: z.string().regex(/^[a-zA-Z0-9]{1,32}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/2/users/:id/sources/:source_id',
    sValidator(
      'param',
      z.object({ id: UserIdSchema, source_id: z.string().regex(/^[a-zA-Z0-9]{1,32}$/) }),
    ),
    sValidator('json', UpdateUserSourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:id/sources/:source_id',
    sValidator(
      'param',
      z.object({ id: UserIdSchema, source_id: z.string().regex(/^[a-zA-Z0-9]{1,32}$/) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/timelines/reverse_chronological',
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        since_id: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .exactOptional(),
        until_id: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['replies', 'retweets']))
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Poll object.' })
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Place object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/users/:id/tweets',
    sValidator('param', z.object({ id: UserIdSchema })),
    sValidator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(5).max(100),
          )
          .exactOptional(),
        pagination_token: z.string().min(1).exactOptional(),
        start_time: z.iso.datetime({ offset: true }).exactOptional(),
        end_time: z.iso.datetime({ offset: true }).exactOptional(),
        since_id: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .exactOptional(),
        until_id: z
          .string()
          .regex(/^[0-9]{1,19}$/)
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['replies', 'retweets']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'post.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Post object.' })
          .exactOptional(),
        expansions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        'user.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a User object.' })
          .exactOptional(),
        'media.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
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
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Media object.' })
          .exactOptional(),
        'poll.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Poll object.' })
          .exactOptional(),
        'place.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'contained_within',
                  'country',
                  'country_code',
                  'full_name',
                  'geo',
                  'id',
                  'name',
                  'place_type',
                ]),
              )
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a Place object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:source_user_id/blocking/:target_user_id',
    sValidator('param', z.object({ source_user_id: UserIdSchema, target_user_id: UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:source_user_id/following/:target_user_id',
    sValidator('param', z.object({ source_user_id: UserIdSchema, target_user_id: UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/users/:source_user_id/muting/:target_user_id',
    sValidator('param', z.object({ source_user_id: UserIdSchema, target_user_id: UserIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/2/webhooks',
    sValidator(
      'query',
      z.object({
        'webhook_config.fields': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['created_at', 'id', 'url', 'valid']))
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .meta({ description: 'The fields available for a WebhookConfig object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/2/webhooks', sValidator('json', CreateWebhooksRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/2/webhooks/replay', sValidator('json', CreateWebhookReplayJobRequestSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/2/webhooks/:webhook_id',
    sValidator('param', z.object({ webhook_id: z.string().regex(/^[0-9]{1,19}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/2/webhooks/:webhook_id',
    sValidator('param', z.object({ webhook_id: z.string().regex(/^[0-9]{1,19}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
