import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AcceptChatMessageRequestResponseSchema,
  ActivityStreamResponseSchema,
  AddChatGroupAdminsActionSignaturesSchema,
  AddChatGroupAdminsResponseSchema,
  AddChatGroupMembersActionSignaturesSchema,
  AddChatGroupMembersConversationParticipantKeysSchema,
  AddChatGroupMembersResponseSchema,
  AddChatModeratorRequestSchema,
  AddChatModeratorResponseSchema,
  AddConversationKeysActionSignaturesSchema,
  AddConversationKeysConversationParticipantKeysSchema,
  AddConversationKeysResponseSchema,
  AddListsMemberResponseSchema,
  AddMediaToLibraryRequestSchema,
  AddMediaToLibraryResponseSchema,
  AddPostToAmplifyProgramsRequestSchema,
  AddPostToAmplifyProgramsResponseSchema,
  AddUserPublicKeyPublicKeySchema,
  AddUserPublicKeyResponseSchema,
  AnalyticsIdSchema,
  AppendMediaUploadResponseSchema,
  ApproveChatGroupAdminRequestActionSignaturesSchema,
  ApproveChatGroupAdminRequestResponseSchema,
  ArchiveChatConversationActionSignaturesSchema,
  ArchiveChatConversationResponseSchema,
  ArticleCreateDraftRequestSchema,
  ArticleCreateDraftResponseSchema,
  ArticlePublishResponseSchema,
  BlockUsersDmsResponseSchema,
  CancelScheduledCallResponseSchema,
  ChatMediaUploadAppendResponseSchema,
  ChatMediaUploadFinalizeResponseSchema,
  ChatMediaUploadInitializeRequestSchema,
  ChatMediaUploadInitializeResponseSchema,
  CommunityIdSchema,
  CreateAccountActivitySubscriptionResponseSchema,
  CreateActivitySubscriptionRequestSchema,
  CreateActivitySubscriptionResponseSchema,
  CreateBotRequestSchema,
  CreateBotResponseSchema,
  CreateBroadcastRequestSchema,
  CreateBroadcastResponseSchema,
  CreateCallRequestSchema,
  CreateCallResponseSchema,
  CreateChatConversationRequestSchema,
  CreateChatConversationResponseSchema,
  CreateChatGroupAdminRequestActionSignaturesSchema,
  CreateChatGroupAdminRequestResponseSchema,
  CreateChatGroupJoinRequestActionSignaturesSchema,
  CreateChatGroupJoinRequestResponseSchema,
  CreateCommunityNotesRequestSchema,
  CreateCommunityNotesResponseSchema,
  CreateComplianceJobsResponseSchema,
  CreateDirectMessagesByConversationIdAttachmentsSchema,
  CreateDirectMessagesByConversationIdResponseSchema,
  CreateDirectMessagesByParticipantIdAttachmentsSchema,
  CreateDirectMessagesByParticipantIdResponseSchema,
  CreateDirectMessagesConversationRequestSchema,
  CreateDirectMessagesConversationResponseSchema,
  CreateListsRequestSchema,
  CreateListsResponseSchema,
  CreateMediaMetadataRequestSchema,
  CreateMediaMetadataResponseSchema,
  CreateMediaSubtitlesRequestSchema,
  CreateMediaSubtitlesResponseSchema,
  CreatePostDraftRequestSchema,
  CreatePostDraftResponseSchema,
  CreatePostsRequestSchema,
  CreatePostsResponseSchema,
  CreateScheduledBroadcastRequestSchema,
  CreateScheduledBroadcastResponseSchema,
  CreateSourceRequestSchema,
  CreateSourceResponseSchema,
  CreateUserBroadcastResponseSchema,
  CreateUserSourceResponseSchema,
  CreateUsersBookmarkFolderResponseSchema,
  CreateUsersBookmarkResponseSchema,
  CreateWebhookReplayJobRequestSchema,
  CreateWebhookReplayJobResponseSchema,
  CreateWebhooksRequestSchema,
  CreateWebhooksResponseSchema,
  CreateWebhooksStreamLinkResponseSchema,
  DeleteAccountActivitySubscriptionResponseSchema,
  DeleteActivitySubscriptionResponseSchema,
  DeleteActivitySubscriptionsByIdsResponseSchema,
  DeleteAllConnectionsResponseSchema,
  DeleteBotResponseSchema,
  DeleteBroadcastChatMessageResponseSchema,
  DeleteBroadcastResponseSchema,
  DeleteChatConversationActionSignaturesSchema,
  DeleteChatConversationLegacyActionSignaturesSchema,
  DeleteChatConversationLegacyResponseSchema,
  DeleteChatConversationMessageTtlActionSignaturesSchema,
  DeleteChatConversationMessageTtlResponseSchema,
  DeleteChatConversationResponseSchema,
  DeleteChatMessagesActionSignaturesSchema,
  DeleteChatMessagesResponseSchema,
  DeleteCommunityNotesResponseSchema,
  DeleteComplianceJobsByIdResponseSchema,
  DeleteConnectionsByEndpointResponseSchema,
  DeleteConnectionsByUuidsRequestSchema,
  DeleteConnectionsByUuidsResponseSchema,
  DeleteDirectMessagesEventsResponseSchema,
  DeleteListsResponseSchema,
  DeleteMediaSubtitlesRequestSchema,
  DeleteMediaSubtitlesResponseSchema,
  DeletePostDraftResponseSchema,
  DeletePostsResponseSchema,
  DeleteScheduledBroadcastResponseSchema,
  DeleteSourceResponseSchema,
  DeleteUserBroadcastResponseSchema,
  DeleteUserSourceResponseSchema,
  DeleteUsersBookmarkResponseSchema,
  DeleteWebhooksResponseSchema,
  DeleteWebhooksStreamLinkResponseSchema,
  DisableChatGroupInviteActionSignaturesSchema,
  DisableChatGroupInviteResponseSchema,
  EnableChatGroupInviteActionSignaturesSchema,
  EnableChatGroupInviteResponseSchema,
  EnsureAccountRequestSchema,
  EnsureAccountResponseSchema,
  EvaluateCommunityNotesRequestSchema,
  EvaluateCommunityNotesResponseSchema,
  FinalizeMediaUploadResponseSchema,
  FollowListResponseSchema,
  FollowUserResponseSchema,
  GetAccountActivitySubscriptionCountResponseSchema,
  GetAccountActivitySubscriptionsResponseSchema,
  GetActivitySubscriptionsResponseSchema,
  GetAmplifyProgramPostsResponseSchema,
  GetAmplifyProgramResponseSchema,
  GetAmplifyProgramsResponseSchema,
  GetBotsResponseSchema,
  GetBroadcastChatResponseSchema,
  GetBroadcastResponseSchema,
  GetCallResponseSchema,
  GetChatConversationEventsResponseSchema,
  GetChatConversationPinnedMessagesResponseSchema,
  GetChatConversationResponseSchema,
  GetChatConversationsResponseSchema,
  GetChatGroupAdminRequestsResponseSchema,
  GetChatGroupInviteResponseSchema,
  GetChatMessageRequestResponseSchema,
  GetChatMessageRequestsResponseSchema,
  GetChatModeratorsResponseSchema,
  GetChatMutedUsersResponseSchema,
  GetChatSettingsResponseSchema,
  GetCommunitiesByIdResponseSchema,
  GetComplianceJobsByIdResponseSchema,
  GetComplianceJobsResponseSchema,
  GetConnectionHistoryResponseSchema,
  GetDeveloperAccountResponseSchema,
  GetDirectMessagesEventsByConversationIdResponseSchema,
  GetDirectMessagesEventsByIdResponseSchema,
  GetDirectMessagesEventsByParticipantIdResponseSchema,
  GetDirectMessagesEventsResponseSchema,
  GetListsByIdResponseSchema,
  GetListsFollowersResponseSchema,
  GetListsMembersResponseSchema,
  GetListsPostsResponseSchema,
  GetMediaAnalyticsResponseSchema,
  GetMediaByMediaKeyResponseSchema,
  GetMediaByMediaKeysResponseSchema,
  GetMediaLibraryCategoriesResponseSchema,
  GetMediaUploadStatusResponseSchema,
  GetNewsResponseSchema,
  GetPostDraftsResponseSchema,
  GetPostsAnalyticsResponseSchema,
  GetPostsByIdResponseSchema,
  GetPostsByIdsResponseSchema,
  GetPostsCountsAllResponseSchema,
  GetPostsCountsRecentResponseSchema,
  GetPostsLikingUsersResponseSchema,
  GetPostsQuotedPostsResponseSchema,
  GetPostsRepostedByResponseSchema,
  GetPostsRepostsResponseSchema,
  GetRegionResponseSchema,
  GetRuleCountsResponseSchema,
  GetRulesResponseSchema,
  GetScheduledBroadcastResponseSchema,
  GetScheduledCallResponseSchema,
  GetSourceResponseSchema,
  GetSourceStreamKeyResponseSchema,
  GetSpacesBuyersResponseSchema,
  GetSpacesByCreatorIdsResponseSchema,
  GetSpacesByIdResponseSchema,
  GetSpacesByIdsResponseSchema,
  GetSpacesPostsResponseSchema,
  GetTrendsByWoeidResponseSchema,
  GetTrendsLocationsResponseSchema,
  GetTrendsPersonalizedTrendsResponseSchema,
  GetUsageCreditsResponseSchema,
  GetUsageResponseSchema,
  GetUserBroadcastResponseSchema,
  GetUserSourceResponseSchema,
  GetUsersAffiliatesResponseSchema,
  GetUsersBlockingResponseSchema,
  GetUsersBookmarkFoldersResponseSchema,
  GetUsersBookmarksByFolderIdResponseSchema,
  GetUsersBookmarksResponseSchema,
  GetUsersByIdResponseSchema,
  GetUsersByIdsResponseSchema,
  GetUsersByUsernameResponseSchema,
  GetUsersByUsernamesResponseSchema,
  GetUsersFollowedListsResponseSchema,
  GetUsersFollowersResponseSchema,
  GetUsersFollowingResponseSchema,
  GetUsersLikedPostsResponseSchema,
  GetUsersListMembershipsResponseSchema,
  GetUsersMeFollowersResponseSchema,
  GetUsersMeFollowingResponseSchema,
  GetUsersMeResponseSchema,
  GetUsersMentionsResponseSchema,
  GetUsersMutingResponseSchema,
  GetUsersOwnedListsResponseSchema,
  GetUsersPinnedListsResponseSchema,
  GetUsersPostsResponseSchema,
  GetUsersPublicKeyResponseSchema,
  GetUsersPublicKeysResponseSchema,
  GetUsersRepostsOfMeResponseSchema,
  GetUsersTimelineResponseSchema,
  GetWebhooksResponseSchema,
  GetWebhooksStreamLinksResponseSchema,
  GoLiveScheduledBroadcastResponseSchema,
  HidePostsReplyResponseSchema,
  InitializeChatGroupResponseSchema,
  InitializeMediaUploadRequestSchema,
  InitializeMediaUploadResponseSchema,
  JoinCallMediaSchema,
  JoinCallResponseSchema,
  LeaveCallResponseSchema,
  LikePostResponseSchema,
  ListBroadcastsResponseSchema,
  ListIdSchema,
  ListLiveCategoriesResponseSchema,
  ListScheduledBroadcastsResponseSchema,
  ListScheduledCallsResponseSchema,
  ListSourcesResponseSchema,
  ListUserBroadcastsResponseSchema,
  ListUserSourcesResponseSchema,
  MarkChatConversationReadActionSignaturesSchema,
  MarkChatConversationReadResponseSchema,
  MarkChatConversationUnreadResponseSchema,
  MediaIdSchema,
  MediaUploadRequestSchema,
  MediaUploadResponseSchema,
  MuteBroadcastChatUserResponseSchema,
  MuteChatConversationActionSignaturesSchema,
  MuteChatConversationResponseSchema,
  MuteChatUserRequestSchema,
  MuteChatUserResponseSchema,
  MuteUserResponseSchema,
  NoteIdSchema,
  PinListResponseSchema,
  PostIdSchema,
  PublicKeyIdSchema,
  RejectChatGroupAdminRequestActionSignaturesSchema,
  RejectChatGroupAdminRequestResponseSchema,
  RejectChatGroupJoinRequestsActionSignaturesSchema,
  RejectChatGroupJoinRequestsResponseSchema,
  RemoveChatGroupAdminsActionSignaturesSchema,
  RemoveChatGroupAdminsResponseSchema,
  RemoveChatGroupMembersActionSignaturesSchema,
  RemoveChatGroupMembersGroupKeyRotationDataSchema,
  RemoveChatGroupMembersResponseSchema,
  RemoveChatModeratorResponseSchema,
  RemoveListsMemberByUserIdResponseSchema,
  RemoveMediaFromLibraryResponseSchema,
  RepostPostResponseSchema,
  RespondToScheduledCallResponseSchema,
  RevokeBotTokenResponseSchema,
  RotateBotTokenResponseSchema,
  ScheduleCallRequestSchema,
  ScheduleCallResponseSchema,
  SearchCommunitiesResponseSchema,
  SearchCommunityNotesWrittenResponseSchema,
  SearchEligiblePostsResponseSchema,
  SearchNewsResponseSchema,
  SearchPostsAllResponseSchema,
  SearchPostsRecentResponseSchema,
  SearchSpacesResponseSchema,
  SearchUsersResponseSchema,
  SendBroadcastChatResponseSchema,
  SendChatMessageContentSchema,
  SendChatMessageResponseSchema,
  SendChatTypingIndicatorResponseSchema,
  StreamLabelsComplianceResponseSchema,
  StreamLikesComplianceResponseSchema,
  StreamLikesFirehoseResponseSchema,
  StreamLikesSample10ResponseSchema,
  StreamPostsComplianceResponseSchema,
  StreamPostsFirehoseEnResponseSchema,
  StreamPostsFirehoseJaResponseSchema,
  StreamPostsFirehoseKoResponseSchema,
  StreamPostsFirehosePtResponseSchema,
  StreamPostsFirehoseResponseSchema,
  StreamPostsResponseSchema,
  StreamPostsSample10ResponseSchema,
  StreamPostsSampleResponseSchema,
  StreamUsersComplianceResponseSchema,
  UnarchiveChatConversationActionSignaturesSchema,
  UnarchiveChatConversationLegacyActionSignaturesSchema,
  UnarchiveChatConversationLegacyResponseSchema,
  UnarchiveChatConversationResponseSchema,
  UnblockUsersDmsResponseSchema,
  UnfollowListResponseSchema,
  UnfollowUserResponseSchema,
  UnlikePostResponseSchema,
  UnmuteBroadcastChatUserResponseSchema,
  UnmuteChatConversationActionSignaturesSchema,
  UnmuteChatConversationResponseSchema,
  UnmuteChatUserResponseSchema,
  UnmuteUserResponseSchema,
  UnpinListResponseSchema,
  UnrepostPostResponseSchema,
  UpdateActivitySubscriptionResponseSchema,
  UpdateBotResponseSchema,
  UpdateBroadcastResponseSchema,
  UpdateBroadcastStateResponseSchema,
  UpdateChatConversationMessageTtlActionSignaturesSchema,
  UpdateChatConversationMessageTtlResponseSchema,
  UpdateChatConversationScreenCaptureBlockingActionSignaturesSchema,
  UpdateChatConversationScreenCaptureDetectionActionSignaturesSchema,
  UpdateChatConversationScreenCaptureResponseSchema,
  UpdateChatGroupActionSignaturesSchema,
  UpdateChatGroupAdminSettingsActionSignaturesSchema,
  UpdateChatGroupAdminSettingsResponseSchema,
  UpdateChatGroupConversationParticipantKeysSchema,
  UpdateChatGroupResponseSchema,
  UpdateChatGroupRotatedPmkBundleSchema,
  UpdateChatSettingsRequestSchema,
  UpdateChatSettingsResponseSchema,
  UpdateListsResponseSchema,
  UpdateMediaInLibraryMonetizationSchema,
  UpdateMediaInLibraryResponseSchema,
  UpdateRulesAddSchema,
  UpdateRulesDeleteSchema,
  UpdateRulesResponseSchema,
  UpdateScheduledBroadcastResponseSchema,
  UpdateScheduledCallResponseSchema,
  UpdateSourceResponseSchema,
  UpdateUserBroadcastStateResponseSchema,
  UpdateUserSourceResponseSchema,
  UploadComplianceJobSubmissionResponseSchema,
  UserIdSchema,
  UsersIdBlockResponseSchema,
  UsersIdUnblockResponseSchema,
  ValidateAccountActivitySubscriptionResponseSchema,
  ValidateWebhooksResponseSchema,
  WebhookConfigIdSchema,
} from '../components'

const t = initTRPC.create()

export const _2Router = t.router({
  get2Account: t.procedure.output(GetDeveloperAccountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post2Account: t.procedure
    .input(EnsureAccountRequestSchema)
    .output(EnsureAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2AccountActivitySubscriptionsCount: t.procedure
    .output(GetAccountActivitySubscriptionCountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2AccountActivityWebhooksWebhookIdSubscriptionsAll: t.procedure
    .input(type({ webhook_id: WebhookConfigIdSchema }))
    .output(ValidateAccountActivitySubscriptionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2AccountActivityWebhooksWebhookIdSubscriptionsAll: t.procedure
    .input(type({ webhook_id: WebhookConfigIdSchema }))
    .output(CreateAccountActivitySubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2AccountActivityWebhooksWebhookIdSubscriptionsAllList: t.procedure
    .input(type({ webhook_id: WebhookConfigIdSchema }))
    .output(GetAccountActivitySubscriptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2AccountActivityWebhooksWebhookIdSubscriptionsUserIdAll: t.procedure
    .input(type({ webhook_id: WebhookConfigIdSchema, user_id: UserIdSchema }))
    .output(DeleteAccountActivitySubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ActivityStream: t.procedure
    .input(
      type({
        'backfill_minutes?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(ActivityStreamResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ActivitySubscriptions: t.procedure
    .input(
      type({
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'),
        ),
        'user_id?': UserIdSchema,
      }),
    )
    .output(GetActivitySubscriptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ActivitySubscriptions: t.procedure
    .input(CreateActivitySubscriptionRequestSchema)
    .output(CreateActivitySubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2ActivitySubscriptions: t.procedure
    .input(
      type({
        ids: type(type(type('string').and(/^[0-9]{1,19}$/)).array()).and(
          type('1 <= unknown[] <= 100'),
        ),
      }),
    )
    .output(DeleteActivitySubscriptionsByIdsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2ActivitySubscriptionsSubscriptionId: t.procedure
    .input(
      type({
        subscription_id: type('string').and(/^[0-9]{1,19}$/),
        'tag?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('Optional caller-defined tag.'),
        'webhook_id?': type('string')
          .and(/^[0-9]{1,19}$/)
          .describe('Webhook to deliver the subscription events to.'),
      }),
    )
    .output(UpdateActivitySubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2ActivitySubscriptionsSubscriptionId: t.procedure
    .input(type({ subscription_id: type('string').and(/^[0-9]{1,19}$/) }))
    .output(DeleteActivitySubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ArticlesDraft: t.procedure
    .input(ArticleCreateDraftRequestSchema)
    .output(ArticleCreateDraftResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ArticlesArticleIdPublish: t.procedure
    .input(type({ article_id: type('string').and(/^[0-9]{1,19}$/) }))
    .output(ArticlePublishResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2Bots: t.procedure
    .input(
      type({
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'expansions?': type(
          type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
      }),
    )
    .output(GetBotsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2Bots: t.procedure
    .input(CreateBotRequestSchema)
    .output(CreateBotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2BotsId: t.procedure
    .input(
      type({
        id: type('string').and(/^[0-9]{1,19}$/),
        'display_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('New display name.'),
        'dm_permission?': type("'everyone' | 'premium' | 'no_one'").describe(
          "Who may send the bot Direct Messages: everyone, or premium for verified senders only. Premium isn't meant for org-only bots, since everyone in an org-only bot's developer account should be able to message it, verified or not; requesting premium for one may be refused with a 400. The no_one value is deprecated and kept only so bots that already use it can keep it; choosing it for any other bot may be refused with a 400.",
        ),
        'handle?': type('string')
          .and(/^[A-Za-z0-9_]{5,15}$/)
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
          .describe(
            'New handle (X screen name): 5-15 characters, letters, numbers, or underscores.',
          ),
      }),
    )
    .output(UpdateBotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2BotsId: t.procedure
    .input(type({ id: type('string').and(/^[0-9]{1,19}$/) }))
    .output(DeleteBotResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2BotsIdToken: t.procedure
    .input(
      type({
        id: type('string').and(/^[0-9]{1,19}$/),
        'scopes?': type('string[]').describe(
          'Scopes for the new bearer token. Broadcast moderation additionally supports broadcast.read and broadcast.write. Defaults to the XChat scope set (dm.read, dm.write, tweet.read, users.read, media.write).',
        ),
      }),
    )
    .output(RotateBotTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2BotsIdToken: t.procedure
    .input(type({ id: type('string').and(/^[0-9]{1,19}$/) }))
    .output(RevokeBotTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2Broadcasts: t.procedure
    .input(
      type({
        'ids?': type(type(type('string').and(/^[a-zA-Z0-9]{1,24}$/)).array()).and(
          type('1 <= unknown[] <= 100'),
        ),
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'broadcast.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Broadcast object.'),
      }),
    )
    .output(ListBroadcastsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2Broadcasts: t.procedure
    .input(CreateBroadcastRequestSchema)
    .output(CreateBroadcastResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2BroadcastsCategories: t.procedure.output(ListLiveCategoriesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get2BroadcastsChatModerators: t.procedure
    .input(
      type({
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'expansions?': type(
          type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
      }),
    )
    .output(GetChatModeratorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2BroadcastsChatModerators: t.procedure
    .input(AddChatModeratorRequestSchema)
    .output(AddChatModeratorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2BroadcastsChatModeratorsUserId: t.procedure
    .input(type({ user_id: type('string').and(/^[1-9][0-9]{0,18}$/) }))
    .output(RemoveChatModeratorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2BroadcastsChatMutes: t.procedure
    .input(
      type({
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'broadcast_chat_mute.fields?': type("'end_at_ms'[]")
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a BroadcastChatMute object.'),
        'expansions?': type("'user_id'[]")
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
      }),
    )
    .output(GetChatMutedUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2BroadcastsChatMutes: t.procedure
    .input(MuteChatUserRequestSchema)
    .output(MuteChatUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2BroadcastsChatMutesUserId: t.procedure
    .input(
      type({
        user_id: type('string').and(/^[1-9][0-9]{0,18}$/),
        'broadcast_id?': type('string').and(/^[a-zA-Z0-9]{1,24}$/),
      }),
    )
    .output(UnmuteChatUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2BroadcastsScheduled: t.procedure
    .input(
      type({
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'oldest_start_time?': 'string',
        'newest_start_time?': 'string',
        'pagination_token?': 'string',
      }),
    )
    .output(ListScheduledBroadcastsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2BroadcastsScheduled: t.procedure
    .input(CreateScheduledBroadcastRequestSchema)
    .output(CreateScheduledBroadcastResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2BroadcastsScheduledId: t.procedure
    .input(type({ id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) }))
    .output(GetScheduledBroadcastResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2BroadcastsScheduledId: t.procedure
    .input(
      type({
        id: type('string').and(/^[a-zA-Z0-9]{1,24}$/),
        'available_for_replay?': type('boolean').describe('Enable replay.'),
        'chat_option?': type('string')
          .and(/^[0-9]{1,19}$/)
          .describe(
            "Who can chat (numeric string): `0` default, `1` chat off, `2` everyone, `3` verified accounts, `4` accounts the host follows, `5` the host's subscribers, `6` accounts followed by an account the host follows.",
          ),
        'description?': type('string').describe('Description.'),
        'is_locked?': type('boolean').describe('Lock the broadcast.'),
        'locale?': type('string').describe('Locale.'),
        'manual_publish?': type('boolean').describe(
          'If true, do not auto-publish at start; call POST .../live when ready.',
        ),
        'roll_forward?': type('boolean').describe(
          'Deprecated: recurring schedules are being retired and `true` will be rejected.',
        ),
        scheduled_broadcast_id: type('string')
          .and(/^[0-9]{1,19}$/)
          .describe('Numeric scheduler id from create/list/get.'),
        scheduled_end_ms: type('string')
          .and(/^[0-9]{1,19}$/)
          .describe('End time, ms since Unix epoch (decimal string).'),
        scheduled_start_ms: type('string')
          .and(/^[0-9]{1,19}$/)
          .describe('Start time, ms since Unix epoch (decimal string).'),
        'source_id?': type('string').describe(
          "Source to bind: a source's `id` from GET /2/sources. A stream key is also accepted but deprecated; stream keys stop being accepted when the /2/users/:id/sources and /2/users/:id/broadcasts routes reach end of life on January 1, 2027.",
        ),
        'thumbnail_media_id?': type('string')
          .and(/^[0-9]{1,19}$/)
          .describe('Pre-live slate media id (numeric string).'),
        'title?': type('string').describe('Title / status text.'),
      }),
    )
    .output(UpdateScheduledBroadcastResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2BroadcastsScheduledId: t.procedure
    .input(type({ id: type('string').and(/^[a-zA-Z0-9]{1,24}$/), 'roll_forward?': 'boolean' }))
    .output(DeleteScheduledBroadcastResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2BroadcastsScheduledIdLive: t.procedure
    .input(type({ id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) }))
    .output(GoLiveScheduledBroadcastResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2BroadcastsId: t.procedure
    .input(
      type({
        id: type('string').and(/^[a-zA-Z0-9]{1,24}$/),
        'broadcast.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Broadcast object.'),
      }),
    )
    .output(GetBroadcastResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2BroadcastsId: t.procedure
    .input(
      type({
        id: type('string').and(/^[a-zA-Z0-9]{1,24}$/),
        'chat_option?': type('number.integer >= 0 & number.integer <= 6').describe(
          "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows.",
        ),
        'live_category_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            "New live category, e.g. `gaming`. Ids come from GET /2/broadcasts/categories; an unknown id is a 400. An empty string removes the broadcast's category.",
          ),
        'title?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('New broadcast title.'),
      }),
    )
    .output(UpdateBroadcastResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2BroadcastsId: t.procedure
    .input(type({ id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) }))
    .output(DeleteBroadcastResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2BroadcastsIdChat: t.procedure
    .input(
      type({
        id: type('string').and(/^[a-zA-Z0-9]{1,24}$/),
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 200',
        'pagination_token?': 'string',
        'broadcast_chat_message.fields?': type(
          type(
            "'author_name' | 'author_username' | 'broadcast_id' | 'created_at_ms' | 'id' | 'relay_source' | 'relay_user' | 'reply_to' | 'text'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a BroadcastChatMessage object.'),
        'expansions?': type("'author_id'[]")
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
      }),
    )
    .output(GetBroadcastChatResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2BroadcastsIdChat: t.procedure
    .input(
      type({
        id: type('string').and(/^[a-zA-Z0-9]{1,24}$/),
        'relay_source?': type('string')
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe(
            "The platform this message was relayed from, shown as that platform's icon next to the message: `youtube`, `twitch`, `kick`, `facebook`, `rumble`, `tiktok` or `instagram`. Only apps approved for chat relay may set it.",
          ),
        'relay_user?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            "The name of the person who wrote this message on the platform it was relayed from, shown next to that platform's icon. Display text only, not an X account. Requires `relay_source`. Links are not allowed.",
          ),
        'reply_to?': type('string')
          .and(/^[0-9]{1,19}$/)
          .describe('Message id to reply to, returned as timestamp when sent.'),
        text: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe('The chat message text.'),
      }),
    )
    .output(SendBroadcastChatResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2BroadcastsIdChatMutes: t.procedure
    .input(
      type({
        id: type('string').and(/^[a-zA-Z0-9]{1,24}$/),
        'end_at_ms?': type('string')
          .and(/^[1-9][0-9]{0,18}$/)
          .describe(
            'The Unix timestamp in milliseconds when the mute expires. Omit this field to mute indefinitely.',
          ),
        'message_id?': type('string')
          .and(/^[1-9][0-9]{0,18}$/)
          .describe('A chat message to remove while muting the user.'),
        user_id: type('string')
          .and(/^[1-9][0-9]{0,18}$/)
          .describe('The user to mute.'),
      }),
    )
    .output(MuteBroadcastChatUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2BroadcastsIdChatMutesUserId: t.procedure
    .input(
      type({
        id: type('string').and(/^[a-zA-Z0-9]{1,24}$/),
        user_id: type('string').and(/^[1-9][0-9]{0,18}$/),
      }),
    )
    .output(UnmuteBroadcastChatUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2BroadcastsIdChatMessageId: t.procedure
    .input(
      type({
        id: type('string').and(/^[a-zA-Z0-9]{1,24}$/),
        message_id: type('string').and(/^[0-9]{1,19}$/),
      }),
    )
    .output(DeleteBroadcastChatMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2BroadcastsIdState: t.procedure
    .input(
      type({
        id: type('string').and(/^[a-zA-Z0-9]{1,24}$/),
        'chat_option?': type('number.integer').describe('Not allowed with `END`.'),
        'locale?': type('string').describe('Not allowed with `END`.'),
        'should_not_tweet?': type('boolean').describe('Not allowed with `END`.'),
        state: type('string').describe('`END`. `PUBLISH` is not supported.'),
        'title?': type('string').describe('Not allowed with `END`.'),
      }),
    )
    .output(UpdateBroadcastStateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2Calls: t.procedure
    .input(CreateCallRequestSchema)
    .output(CreateCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2CallsScheduled: t.procedure
    .input(
      type({
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'scheduled_call.fields?': type(
          type(
            "'calendar' | 'call_id' | 'description' | 'end_time' | 'id' | 'join_url' | 'occurrence_start_time' | 'recurrence' | 'start_time' | 'status' | 'time_zone' | 'title'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a ScheduledCall object.'),
        'expansions?': type(type("'call_id' | 'invitees' | 'organizer_id'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'call.fields?': type(
          type(
            "'conversation_id' | 'created_at' | 'id' | 'join_policy' | 'join_url' | 'participant_count' | 'title' | 'viewer_may_join'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Call object.'),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
      }),
    )
    .output(ListScheduledCallsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2CallsScheduled: t.procedure
    .input(ScheduleCallRequestSchema)
    .output(ScheduleCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2CallsScheduledId: t.procedure
    .input(
      type({
        id: type('string').and(/^[0-9]{1,19}$/),
        'scheduled_call.fields?': type(
          type(
            "'calendar' | 'call_id' | 'description' | 'end_time' | 'id' | 'join_url' | 'occurrence_start_time' | 'recurrence' | 'start_time' | 'status' | 'time_zone' | 'title'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a ScheduledCall object.'),
        'expansions?': type(type("'call_id' | 'invitees' | 'organizer_id'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'call.fields?': type(
          type(
            "'conversation_id' | 'created_at' | 'id' | 'join_policy' | 'join_url' | 'participant_count' | 'title' | 'viewer_may_join'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Call object.'),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
      }),
    )
    .output(GetScheduledCallResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2CallsScheduledId: t.procedure
    .input(
      type({
        id: type('string').and(/^[0-9]{1,19}$/),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('What the call is about.'),
        'duration_minutes?': type('number.integer >= 1 & number.integer <= 44640').describe(
          'How long the call lasts, in minutes.',
        ),
        'invitee_ids?': type(type(type('string').and(/^[0-9]{1,19}$/)).array())
          .and(type('1 <= unknown[] <= 100'))
          .describe(
            'Everyone to invite: replaces the invite list. At most 25 of them may be people not invited yet.',
          ),
        'notify_invitees?': type('boolean').describe(
          'Whether invitees get an email about the change. Defaults to true.',
        ),
        'occurrence_start_time?': type('string')
          .and(
            /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):[0-5]\d:[0-5]\d(\.\d{1,9})?(Z|[+-]([01]\d|2[0-3]):[0-5]\d)$/,
          )
          .describe(
            'Start of the occurrence that scope this or this_and_following refers to (RFC 3339).',
          ),
        'recurrence?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('RFC 5545 RRULE to repeat the call by, such as FREQ=WEEKLY;BYDAY=MO.'),
        'scope?': type("'all' | 'this' | 'this_and_following'").describe(
          'Which occurrences of a recurring call: all (the default without occurrence_start_time), this (the default with it), or this_and_following.',
        ),
        'start_time?': type('string')
          .and(
            /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):[0-5]\d:[0-5]\d(\.\d{1,9})?(Z|[+-]([01]\d|2[0-3]):[0-5]\d)$/,
          )
          .describe('When the call (or the chosen occurrence) starts now (RFC 3339).'),
        'time_zone?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('IANA time zone the recurrence follows.'),
        'title?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Title invitees see.'),
      }),
    )
    .output(UpdateScheduledCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2CallsScheduledId: t.procedure
    .input(
      type({
        id: type('string').and(/^[0-9]{1,19}$/),
        'scope?': "'all' | 'this' | 'this_and_following'",
        'occurrence_start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'notify_invitees?': 'boolean',
      }),
    )
    .output(CancelScheduledCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2CallsScheduledIdRsvp: t.procedure
    .input(
      type({
        id: type('string').and(/^[0-9]{1,19}$/),
        'occurrence_start_time?': type('string')
          .and(
            /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):[0-5]\d:[0-5]\d(\.\d{1,9})?(Z|[+-]([01]\d|2[0-3]):[0-5]\d)$/,
          )
          .describe(
            'Start of the occurrence that scope this or this_and_following refers to (RFC 3339).',
          ),
        response: type("'accepted' | 'declined' | 'tentative'").describe(
          'The answer to the invitation.',
        ),
        'scope?': type("'all' | 'this' | 'this_and_following'").describe(
          'Which occurrences of a recurring call: all (the default without occurrence_start_time), this (the default with it), or this_and_following.',
        ),
      }),
    )
    .output(RespondToScheduledCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2CallsId: t.procedure
    .input(
      type({
        id: type('string').and(/^[A-Za-z0-9_-]{1,64}$/),
        'call.fields?': type(
          type(
            "'conversation_id' | 'created_at' | 'id' | 'join_policy' | 'join_url' | 'participant_count' | 'title' | 'viewer_may_join'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Call object.'),
        'expansions?': type("'host_id'[]")
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
      }),
    )
    .output(GetCallResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2CallsIdJoin: t.procedure
    .input(
      type({
        id: type('string').and(/^[A-Za-z0-9_-]{1,64}$/),
        'media?': JoinCallMediaSchema.describe('The media session to start.'),
      }),
    )
    .output(JoinCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2CallsIdLeave: t.procedure
    .input(type({ id: type('string').and(/^[A-Za-z0-9_-]{1,64}$/) }))
    .output(LeaveCallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ChatConversations: t.procedure
    .input(
      type({
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        'pagination_token?': 'string',
        'unread_only?': 'boolean',
        'type?': "'direct' | 'group'",
        'is_archived?': 'boolean',
        'is_muted?': 'boolean',
        'participant_ids?': type(type(type('string').and(/^[0-9]{1,19}$/)).array())
          .and(type('1 <= unknown[] <= 10'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'participant_query?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'chat_conversation.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a ChatConversation object.'),
        'expansions?': type(type("'admin_ids' | 'member_ids' | 'participant_ids'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
      }),
    )
    .output(GetChatConversationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsGroup: t.procedure
    .input(CreateChatConversationRequestSchema)
    .output(CreateChatConversationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsGroupInitialize: t.procedure
    .output(InitializeChatGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ChatConversationsId: t.procedure
    .input(
      type({
        id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        'chat_conversation.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a ChatConversation object.'),
        'expansions?': type(type("'admin_ids' | 'member_ids' | 'participant_ids'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
      }),
    )
    .output(GetChatConversationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2ChatConversationsId: t.procedure
    .input(
      type({
        id: type('string').and(/^g[0-9]{1,19}$/),
        'action_signatures?': type(UpdateChatGroupActionSignaturesSchema)
          .array()
          .describe('Signatures for this action, forwarded in the order they are sent.'),
        'base64_encoded_key_rotation?': type('string').describe(
          'Base64-encoded key rotation payload.',
        ),
        conversation_key_version: type('string')
          .and(/^[0-9]{1,19}$/)
          .describe('Version of the conversation key the values are encrypted with.'),
        'conversation_participant_keys?': type(UpdateChatGroupConversationParticipantKeysSchema)
          .array()
          .describe('Encrypted conversation keys for each participant.'),
        'group_avatar_url?': type('string').describe('Encrypted group avatar URL.'),
        'group_description?': type('string').describe('Encrypted group description.'),
        'group_name?': type('string').describe('Encrypted group name.'),
        modified_fields: type(
          type("'group_name' | 'group_avatar_url' | 'group_description'").array(),
        )
          .and(type('unknown[] >= 1'))
          .describe('The group values this request changes.'),
        'rotated_pmk_bundle?': type(UpdateChatGroupRotatedPmkBundleSchema)
          .array()
          .describe('Pin keys re-wrapped with the rotated conversation key.'),
      }),
    )
    .output(UpdateChatGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2ChatConversationsId: t.procedure
    .input(
      type({
        id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        'action_signatures?': type(DeleteChatConversationLegacyActionSignaturesSchema)
          .array()
          .describe('Signatures for this action, forwarded in the order they are sent.'),
      }),
    )
    .output(DeleteChatConversationLegacyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ChatConversationsIdAdminRequests: t.procedure
    .input(
      type({
        id: type('string').and(/^g[0-9]{1,19}$/),
        'pagination_token?': 'string',
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'expansions?': type(
          type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
      }),
    )
    .output(GetChatGroupAdminRequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdAdminRequests: t.procedure
    .input(
      type({
        id: type('string').and(/^g[0-9]{1,19}$/),
        'action_signatures?': type(CreateChatGroupAdminRequestActionSignaturesSchema)
          .array()
          .describe('Signatures for this action, forwarded in the order they are sent.'),
      }),
    )
    .output(CreateChatGroupAdminRequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdAdminRequestsUserIdApprove: t.procedure
    .input(
      type({
        id: type('string').and(/^g[0-9]{1,19}$/),
        user_id: type('string').and(/^[0-9]{1,19}$/),
        'action_signatures?': type(ApproveChatGroupAdminRequestActionSignaturesSchema)
          .array()
          .describe('Signatures for this action, forwarded in the order they are sent.'),
      }),
    )
    .output(ApproveChatGroupAdminRequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdAdminRequestsUserIdReject: t.procedure
    .input(
      type({
        id: type('string').and(/^g[0-9]{1,19}$/),
        user_id: type('string').and(/^[0-9]{1,19}$/),
        'action_signatures?': type(RejectChatGroupAdminRequestActionSignaturesSchema)
          .array()
          .describe('Signatures for this action, forwarded in the order they are sent.'),
      }),
    )
    .output(RejectChatGroupAdminRequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2ChatConversationsIdAdminSettings: t.procedure
    .input(
      type({
        id: type('string').and(/^g[0-9]{1,19}$/),
        'action_signatures?': type(UpdateChatGroupAdminSettingsActionSignaturesSchema)
          .array()
          .describe('Signatures for this action, forwarded in the order they are sent.'),
        'add_member?': type('boolean').describe('When true, only admins can add members.'),
        'block_screen_capture?': type('boolean').describe(
          'When true, only admins can change screen capture blocking. Through the API, only admins can change screen capture in a group, whatever this setting says.',
        ),
        'edit_group_info?': type('boolean').describe(
          'When true, only admins can edit the group name, avatar, and description.',
        ),
        'edit_message_ttl?': type('boolean').describe(
          'When true, only admins can change the disappearing-message timer.',
        ),
        'send_message?': type('boolean').describe('When true, only admins can send messages.'),
        'start_call?': type('boolean').describe('When true, only admins can start calls.'),
      }),
    )
    .output(UpdateChatGroupAdminSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdAdmins: t.procedure
    .input(
      type({
        id: type('string').and(/^g[0-9]{1,19}$/),
        'action_signatures?': type(AddChatGroupAdminsActionSignaturesSchema)
          .array()
          .describe('Signatures for this action, forwarded in the order they are sent.'),
        user_ids: type(type(type('string').and(/^[0-9]{1,19}$/)).array())
          .and(type('unknown[] >= 1'))
          .describe('List of member user IDs to make admins.'),
      }),
    )
    .output(AddChatGroupAdminsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdAdminsRemove: t.procedure
    .input(
      type({
        id: type('string').and(/^g[0-9]{1,19}$/),
        'action_signatures?': type(RemoveChatGroupAdminsActionSignaturesSchema)
          .array()
          .describe('Signatures for this action, forwarded in the order they are sent.'),
        user_ids: type(type(type('string').and(/^[0-9]{1,19}$/)).array())
          .and(type('unknown[] >= 1'))
          .describe('List of admin user IDs to revoke admin rights from.'),
      }),
    )
    .output(RemoveChatGroupAdminsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdArchive: t.procedure
    .input(
      type({
        id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        'action_signatures?': type(ArchiveChatConversationActionSignaturesSchema)
          .array()
          .describe('Signatures for this action, forwarded in the order they are sent.'),
      }),
    )
    .output(ArchiveChatConversationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2ChatConversationsIdArchive: t.procedure
    .input(
      type({
        id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        'action_signatures?': type(UnarchiveChatConversationLegacyActionSignaturesSchema)
          .array()
          .describe('Signatures for this action, forwarded in the order they are sent.'),
      }),
    )
    .output(UnarchiveChatConversationLegacyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdDelete: t.procedure
    .input(
      type({
        id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        'action_signatures?': type(DeleteChatConversationActionSignaturesSchema)
          .array()
          .describe('Signatures for this action, forwarded in the order they are sent.'),
      }),
    )
    .output(DeleteChatConversationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ChatConversationsIdEvents: t.procedure
    .input(
      type({
        id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'pagination_token?': 'string',
        'chat_message_event.fields?': type(
          type(
            "'conversation_id' | 'conversation_key_version' | 'conversation_token' | 'created_at' | 'encoded_event' | 'id' | 'is_trusted' | 'message_event_signature' | 'previous_id' | 'sender_id'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a ChatMessageEvent object.'),
      }),
    )
    .output(GetChatConversationEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdInvite: t.procedure
    .input(
      type({
        id: type('string').and(/^g[0-9]{1,19}$/),
        'action_signatures?': type(EnableChatGroupInviteActionSignaturesSchema)
          .array()
          .describe('Signatures for this action, forwarded in the order they are sent.'),
        'affiliate_user_id?': type('string')
          .and(/^[0-9]{1,19}$/)
          .describe('ID of the affiliate account to associate with the link.'),
        'decrypted_avatar_url?': type('string')
          .and(/^https:\/\//)
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('Group avatar URL (https) to show on the invite preview.'),
        'decrypted_title?': type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Group name to show on the invite preview.'),
        'invite_url?': type('string')
          .and(/^https:\/\/x\.com\/i\/chat\/group_join\/g[0-9]{1,19}\/[A-Za-z0-9_-]{10}$/)
          .describe(
            "Invite link built by the client, in the form https://x.com/i/chat/group_join/<conversation_id>/<token>, where the token is exactly 10 letters, digits, '-' or '_'. The conversation segment must match the path ID. It is part of the signed payload, so it is required when action_signatures is sent.",
          ),
        'validity_duration_msec?': type('string')
          .and(/^[0-9]{1,19}$/)
          .describe(
            'How long the link stays valid, in milliseconds, from the time of the request. With action_signatures, send validity_expiry_timestamp_msec instead.',
          ),
        'validity_expiry_timestamp_msec?': type('string')
          .and(/^[0-9]{1,19}$/)
          .describe(
            'When the link expires, in epoch milliseconds. Must be in the future. If validity_duration_msec is also sent, the two must agree within a minute.',
          ),
        'welcome_message?': type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Message shown to people who open the link.'),
      }),
    )
    .output(EnableChatGroupInviteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdInviteDisable: t.procedure
    .input(
      type({
        id: type('string').and(/^g[0-9]{1,19}$/),
        'action_signatures?': type(DisableChatGroupInviteActionSignaturesSchema)
          .array()
          .describe('Signatures for this action, forwarded in the order they are sent.'),
      }),
    )
    .output(DisableChatGroupInviteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ChatConversationsIdInvitesToken: t.procedure
    .input(
      type({
        id: type('string').and(/^g[0-9]{1,19}$/),
        token: type('string').and(/^[A-Za-z0-9_-]{10}$/),
        'chat_group_invite.fields?': type(
          type(
            "'conversation_id' | 'expires_at' | 'group_avatar_url' | 'group_name' | 'invite_url' | 'join_state' | 'member_count' | 'token' | 'welcome_message'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a ChatGroupInvite object.'),
      }),
    )
    .output(GetChatGroupInviteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdJoinRequests: t.procedure
    .input(
      type({
        id: type('string').and(/^g[0-9]{1,19}$/),
        'action_signatures?': type(CreateChatGroupJoinRequestActionSignaturesSchema)
          .array()
          .describe('Signatures for this action, forwarded in the order they are sent.'),
        token: type('string')
          .and(/^[A-Za-z0-9_-]{10}$/)
          .describe("The 10-character invite token from the group's invite link."),
      }),
    )
    .output(CreateChatGroupJoinRequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdJoinRequestsReject: t.procedure
    .input(
      type({
        id: type('string').and(/^g[0-9]{1,19}$/),
        'action_signatures?': type(RejectChatGroupJoinRequestsActionSignaturesSchema)
          .array()
          .describe('Signatures for this action, forwarded in the order they are sent.'),
        user_ids: type(type(type('string').and(/^[0-9]{1,19}$/)).array())
          .and(type('unknown[] >= 1'))
          .describe('List of user IDs whose join requests to reject.'),
      }),
    )
    .output(RejectChatGroupJoinRequestsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdKeys: t.procedure
    .input(
      type({
        id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        'action_signatures?': type(AddConversationKeysActionSignaturesSchema)
          .array()
          .describe('Signatures for this action, forwarded in the order they are sent.'),
        'base64_encoded_key_rotation?': type('string').describe(
          'Base64-encoded key rotation payload for ratchet tree key management.',
        ),
        conversation_key_version: type('string').describe(
          'Version of the conversation encryption key (typically a timestamp in milliseconds).',
        ),
        conversation_participant_keys: type(AddConversationKeysConversationParticipantKeysSchema)
          .array()
          .describe('Encrypted conversation keys for each participant.'),
      }),
    )
    .output(AddConversationKeysResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdMembers: t.procedure
    .input(
      type({
        id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        'action_signatures?': type(AddChatGroupMembersActionSignaturesSchema)
          .array()
          .describe('Signatures for this action, forwarded in the order they are sent.'),
        'conversation_key_version?': type('string').describe(
          'Version of the new rotated conversation key.',
        ),
        'conversation_participant_keys?': type(AddChatGroupMembersConversationParticipantKeysSchema)
          .array()
          .describe('Encrypted conversation keys for each participant.'),
        'encrypted_avatar_url?': type('string').describe(
          'Re-encrypted group avatar URL with new conversation key.',
        ),
        'encrypted_title?': type('string').describe(
          'Re-encrypted group title with new conversation key.',
        ),
        user_ids: type('string[]').describe('List of user IDs to add to the group conversation.'),
      }),
    )
    .output(AddChatGroupMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdMembersRemove: t.procedure
    .input(
      type({
        id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        'action_signatures?': type(RemoveChatGroupMembersActionSignaturesSchema)
          .array()
          .describe('Signatures for this action, forwarded in the order they are sent.'),
        'group_key_rotation_data?': RemoveChatGroupMembersGroupKeyRotationDataSchema.describe(
          'Conversation key rotated as part of this removal. Omit it when the removal does not change the key.',
        ),
        user_ids: type('string[]')
          .and(type('unknown[] >= 1'))
          .describe('List of user IDs to remove from the group conversation.'),
      }),
    )
    .output(RemoveChatGroupMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2ChatConversationsIdMessageTtl: t.procedure
    .input(
      type({
        id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        'action_signatures?': type(UpdateChatConversationMessageTtlActionSignaturesSchema)
          .array()
          .describe('Signatures for this action, forwarded in the order they are sent.'),
        message_ttl_ms: type('string')
          .and(/^[0-9]{1,19}$/)
          .describe('How long new messages last, in milliseconds.'),
      }),
    )
    .output(UpdateChatConversationMessageTtlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdMessageTtlRemove: t.procedure
    .input(
      type({
        id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        'action_signatures?': type(DeleteChatConversationMessageTtlActionSignaturesSchema)
          .array()
          .describe('Signatures for this action, forwarded in the order they are sent.'),
      }),
    )
    .output(DeleteChatConversationMessageTtlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdMessages: t.procedure
    .input(
      type({
        id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        'content?': SendChatMessageContentSchema.describe(
          "Unencrypted fallback: use only when the recipient's `receives_your_chat` is `unencrypted`.",
        ),
        'conversation_token?': type('string').describe('Optional conversation token.'),
        'encoded_message_create_event?': type('string').describe(
          'Default. The end-to-end encrypted message: a base64 Thrift MessageCreateEvent from the Chat XDK.',
        ),
        'encoded_message_event_signature?': type('string').describe(
          'Base64-encoded Thrift MessageEventSignature for message verification.',
        ),
        message_id: type('string').describe('Unique identifier for this message.'),
        'xdk_version?': type('string').describe(
          'Version of the Chat XDK that produced the payload.',
        ),
      }),
    )
    .output(SendChatMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdMessagesDelete: t.procedure
    .input(
      type({
        id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        action_signatures: type(DeleteChatMessagesActionSignaturesSchema)
          .array()
          .describe('Signatures for this action, forwarded in the order they are sent.'),
        delete_message_action: type("'delete_for_all' | 'delete_for_self'").describe(
          "delete_for_all removes the messages for every participant; delete_for_self removes them only from the authenticated user's view.",
        ),
        'media_hash_keys?': type('string[]').describe(
          'Hash keys of encrypted media blobs to delete alongside the messages (delete_for_all only).',
        ),
        sequence_ids: type('string[]')
          .and(type('unknown[] >= 1'))
          .describe('Sequence IDs of the messages to delete.'),
      }),
    )
    .output(DeleteChatMessagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdMute: t.procedure
    .input(
      type({
        id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        'action_signatures?': type(MuteChatConversationActionSignaturesSchema)
          .array()
          .describe('Signatures for this action, forwarded in the order they are sent.'),
      }),
    )
    .output(MuteChatConversationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ChatConversationsIdPinnedMessages: t.procedure
    .input(
      type({
        id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        'pagination_token?': type('string').and(/^[0-9]{1,19}$/),
        'chat_pinned_message.fields?': type("'encoded_event'[]")
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a ChatPinnedMessage object.'),
      }),
    )
    .output(GetChatConversationPinnedMessagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdRead: t.procedure
    .input(
      type({
        id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        'action_signatures?': type(MarkChatConversationReadActionSignaturesSchema)
          .array()
          .describe(
            'Signature over the read receipt (a MarkConversationReadEvent). Omit to send it unsigned.',
          ),
      }),
    )
    .output(MarkChatConversationReadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2ChatConversationsIdScreenCapture: t.procedure
    .input(
      type({
        id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        'blocking?': type('boolean').describe(
          'Whether participants are prevented from taking screenshots.',
        ),
        'blocking_action_signatures?': type(
          UpdateChatConversationScreenCaptureBlockingActionSignaturesSchema,
        )
          .array()
          .describe(
            'Signatures for the screenshot blocking change, forwarded in the order they are sent.',
          ),
        'detection?': type('boolean').describe(
          'Whether participants are notified when someone takes a screenshot.',
        ),
        'detection_action_signatures?': type(
          UpdateChatConversationScreenCaptureDetectionActionSignaturesSchema,
        )
          .array()
          .describe(
            'Signatures for the screenshot detection change, forwarded in the order they are sent.',
          ),
      }),
    )
    .output(UpdateChatConversationScreenCaptureResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdTyping: t.procedure
    .input(type({ id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }))
    .output(SendChatTypingIndicatorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdUnarchive: t.procedure
    .input(
      type({
        id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        'action_signatures?': type(UnarchiveChatConversationActionSignaturesSchema)
          .array()
          .describe('Signatures for this action, forwarded in the order they are sent.'),
      }),
    )
    .output(UnarchiveChatConversationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdUnmute: t.procedure
    .input(
      type({
        id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        'action_signatures?': type(UnmuteChatConversationActionSignaturesSchema)
          .array()
          .describe('Signatures for this action, forwarded in the order they are sent.'),
      }),
    )
    .output(UnmuteChatConversationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatConversationsIdUnread: t.procedure
    .input(type({ id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/) }))
    .output(MarkChatConversationUnreadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatMediaUploadInitialize: t.procedure
    .input(ChatMediaUploadInitializeRequestSchema)
    .output(ChatMediaUploadInitializeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatMediaUploadIdAppend: t.procedure
    .input(
      type({
        id: 'string',
        conversation_id: type('string').describe('The XChat conversation the upload belongs to.'),
        media: type('File | string').describe(
          'The media segment bytes: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
        ),
        media_hash_key: type('string').describe(
          'The media hash key returned by the initialize step.',
        ),
        segment_index: type('number.integer >= 0 & number.integer <= 999').describe(
          'The index of this segment in the upload sequence.',
        ),
      }),
    )
    .output(ChatMediaUploadAppendResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatMediaUploadIdFinalize: t.procedure
    .input(
      type({
        id: type('string').and(/^[0-9]{1,19}$/),
        conversation_id: type('string').describe('The XChat conversation the upload belongs to.'),
        media_hash_key: type('string').describe(
          'The media hash key returned by the initialize step.',
        ),
        'message_id?': type('string').describe(
          'Optional message identifier associated with the upload.',
        ),
        num_parts: type('string').describe('Total number of uploaded parts, as a numeric string.'),
        'ttl_msec?': type('string').describe(
          'Optional TTL for the media in milliseconds, as a numeric string.',
        ),
      }),
    )
    .output(ChatMediaUploadFinalizeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ChatMediaIdMediaHashKey: t.procedure
    .input(
      type({
        id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19}|g[0-9]{1,19})$/),
        media_hash_key: type('string').and(/^[a-zA-Z0-9]{1,50}$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ChatMessageRequests: t.procedure
    .input(
      type({
        'inbox_type?': "'you_may_know' | 'low_quality'",
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 50',
        'pagination_token?': type('string').and(/^[0-9]{1,10}$/),
        'chat_message_request.fields?': type(
          type(
            "'conversation_id' | 'conversation_key_events' | 'encoded_message_create_event' | 'has_more_events' | 'message_events' | 'sender_id' | 'sender_recently_modified_profile' | 'social_proof_user_ids'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a ChatMessageRequest object.'),
      }),
    )
    .output(GetChatMessageRequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ChatMessageRequestsId: t.procedure
    .input(
      type({
        id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19})$/),
        'chat_message_request_detail.fields?': type(
          type(
            "'conversation_id' | 'conversation_key_events' | 'has_more_events' | 'message_events' | 'message_request_state' | 'participant_id'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a ChatMessageRequestDetail object.'),
      }),
    )
    .output(GetChatMessageRequestResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ChatMessageRequestsIdAccept: t.procedure
    .input(type({ id: type('string').and(/^([0-9]{1,19}|[0-9]{1,19}-[0-9]{1,19})$/) }))
    .output(AcceptChatMessageRequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ChatSettings: t.procedure
    .input(
      type({
        'chat_settings.fields?': type(
          type(
            "'allow_dms_from' | 'always_allow_dms_from_subscribers' | 'av_settings' | 'dm_quality_filter' | 'dm_receipt_settings'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a ChatSettings object.'),
      }),
    )
    .output(GetChatSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2ChatSettings: t.procedure
    .input(UpdateChatSettingsRequestSchema)
    .output(UpdateChatSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2CommunitiesSearch: t.procedure
    .input(
      type({
        query: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 10 & number.integer <= 100',
        'next_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'community.fields?': type(
          type(
            "'access' | 'created_at' | 'description' | 'id' | 'join_policy' | 'member_count' | 'name'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Community object.'),
      }),
    )
    .output(SearchCommunitiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2CommunitiesId: t.procedure
    .input(
      type({
        id: CommunityIdSchema,
        'community.fields?': type(
          type(
            "'access' | 'created_at' | 'description' | 'id' | 'join_policy' | 'member_count' | 'name'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Community object.'),
      }),
    )
    .output(GetCommunitiesByIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ComplianceJobs: t.procedure
    .input(
      type({
        type: "'tweets' | 'users'",
        'status?': "'created' | 'in_progress' | 'failed' | 'complete'",
        'compliance_job.fields?': type(
          type(
            "'created_at' | 'download_expires_at' | 'download_url' | 'id' | 'name' | 'resumable' | 'status' | 'type' | 'upload_expires_at' | 'upload_url'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a ComplianceJob object.'),
      }),
    )
    .output(GetComplianceJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ComplianceJobs: t.procedure
    .input(
      type({
        'compliance_job.fields?': type(
          type(
            "'created_at' | 'download_expires_at' | 'download_url' | 'id' | 'name' | 'resumable' | 'status' | 'type' | 'upload_expires_at' | 'upload_url'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a ComplianceJob object.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A user-provided name for this job.'),
        'resumable?': type('boolean').describe(
          'Whether to enable the upload URL with support for resumable uploads.',
        ),
        type: type("'tweets' | 'users'").describe('Type of compliance job to list.'),
      }),
    )
    .output(CreateComplianceJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ComplianceJobsId: t.procedure
    .input(
      type({
        id: type('string').and(/^[0-9]{1,19}$/),
        'compliance_job.fields?': type(
          type(
            "'created_at' | 'download_expires_at' | 'download_url' | 'id' | 'name' | 'resumable' | 'status' | 'type' | 'upload_expires_at' | 'upload_url'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a ComplianceJob object.'),
      }),
    )
    .output(GetComplianceJobsByIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2ComplianceJobsId: t.procedure
    .input(
      type({
        id: type('string').and(/^[0-9]{1,19}$/),
        'compliance_job.fields?': type(
          type(
            "'created_at' | 'download_expires_at' | 'download_url' | 'id' | 'name' | 'resumable' | 'status' | 'type' | 'upload_expires_at' | 'upload_url'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a ComplianceJob object.'),
      }),
    )
    .output(DeleteComplianceJobsByIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ComplianceJobsIdDownload: t.procedure
    .input(
      type({
        id: type('string').and(/^[0-9]{1,19}$/),
        token: 'string',
        'compliance_job.fields?': type(
          type(
            "'created_at' | 'download_expires_at' | 'download_url' | 'id' | 'name' | 'resumable' | 'status' | 'type' | 'upload_expires_at' | 'upload_url'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a ComplianceJob object.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2ComplianceJobsIdUpload: t.procedure
    .input(
      type({
        id: type('string').and(/^[0-9]{1,19}$/),
        token: 'string',
        'compliance_job.fields?': type(
          type(
            "'created_at' | 'download_expires_at' | 'download_url' | 'id' | 'name' | 'resumable' | 'status' | 'type' | 'upload_expires_at' | 'upload_url'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a ComplianceJob object.'),
      }),
    )
    .output(UploadComplianceJobSubmissionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2Connections: t.procedure
    .input(
      type({
        'status?': "'active' | 'inactive' | 'all'",
        'endpoints?': type(
          "'filtered_stream' | 'sample_stream' | 'sample10_stream' | 'firehose_stream' | 'tweets_compliance_stream' | 'users_compliance_stream' | 'tweet_label_stream' | 'firehose_stream_lang_en' | 'firehose_stream_lang_ja' | 'firehose_stream_lang_ko' | 'firehose_stream_lang_pt' | 'likes_firehose_stream' | 'likes_sample10_stream' | 'likes_compliance_stream'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'pagination_token?': 'string',
        'connection.fields?': type(
          type(
            "'client_ip' | 'connected_at' | 'disconnect_reason' | 'disconnected_at' | 'endpoint_name' | 'id'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Connection object.'),
      }),
    )
    .output(GetConnectionHistoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2Connections: t.procedure
    .input(DeleteConnectionsByUuidsRequestSchema)
    .output(DeleteConnectionsByUuidsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2ConnectionsAll: t.procedure.output(DeleteAllConnectionsResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  delete2ConnectionsEndpointId: t.procedure
    .input(
      type({
        endpoint_id:
          "'filtered_stream' | 'sample_stream' | 'sample10_stream' | 'firehose_stream' | 'tweets_compliance_stream' | 'users_compliance_stream' | 'tweet_label_stream' | 'firehose_stream_lang_en' | 'firehose_stream_lang_ja' | 'firehose_stream_lang_ko' | 'firehose_stream_lang_pt' | 'likes_firehose_stream' | 'likes_sample10_stream' | 'likes_compliance_stream'",
      }),
    )
    .output(DeleteConnectionsByEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2DmConversations: t.procedure
    .input(CreateDirectMessagesConversationRequestSchema)
    .output(CreateDirectMessagesConversationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2DmConversationsMediaDmIdMediaIdResourceId: t.procedure
    .input(type({ dm_id: 'string', media_id: 'string', resource_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2DmConversationsWithParticipantIdDmEvents: t.procedure
    .input(
      type({
        participant_id: type('string').and(/^[0-9]{1,19}$/),
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'),
        ),
        'event_types?': type(
          type("'MessageCreate' | 'ParticipantsJoin' | 'ParticipantsLeave'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'dm_event.fields?': type(
          type(
            "'attachments' | 'created_at' | 'dm_conversation_id' | 'entities' | 'event_type' | 'id' | 'text'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a DmEvent object.'),
        'expansions?': type(
          type(
            "'attachments.media_keys' | 'attachments.media_keys' | 'participant_ids' | 'referenced_posts' | 'sender_id'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
        'media.fields?': type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Media object.'),
      }),
    )
    .output(GetDirectMessagesEventsByParticipantIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2DmConversationsWithParticipantIdMessages: t.procedure
    .input(
      type({
        participant_id: type('string').and(/^[0-9]{1,19}$/),
        'attachments?': type(CreateDirectMessagesByParticipantIdAttachmentsSchema)
          .array()
          .describe('Attachments to include with the message.'),
        'text?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Text of the Direct Message.'),
      }),
    )
    .output(CreateDirectMessagesByParticipantIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2DmConversationsDmConversationIdMessages: t.procedure
    .input(
      type({
        dm_conversation_id: 'string',
        'attachments?': type(CreateDirectMessagesByConversationIdAttachmentsSchema)
          .array()
          .describe('Attachments to include with the message.'),
        'text?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Text of the Direct Message.'),
      }),
    )
    .output(CreateDirectMessagesByConversationIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2DmConversationsIdDmEvents: t.procedure
    .input(
      type({
        id: type('string').and(/^([0-9]{1,19}-[0-9]{1,19}|[0-9]{15,19})$/),
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'),
        ),
        'event_types?': type(
          type("'MessageCreate' | 'ParticipantsJoin' | 'ParticipantsLeave'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'dm_event.fields?': type(
          type(
            "'attachments' | 'created_at' | 'dm_conversation_id' | 'entities' | 'event_type' | 'id' | 'text'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a DmEvent object.'),
        'expansions?': type(
          type(
            "'attachments.media_keys' | 'attachments.media_keys' | 'participant_ids' | 'referenced_posts' | 'sender_id'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
        'media.fields?': type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Media object.'),
      }),
    )
    .output(GetDirectMessagesEventsByConversationIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2DmEvents: t.procedure
    .input(
      type({
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'),
        ),
        'event_types?': type(
          type("'MessageCreate' | 'ParticipantsJoin' | 'ParticipantsLeave'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'dm_event.fields?': type(
          type(
            "'attachments' | 'created_at' | 'dm_conversation_id' | 'entities' | 'event_type' | 'id' | 'text'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a DmEvent object.'),
        'expansions?': type(
          type(
            "'attachments.media_keys' | 'attachments.media_keys' | 'participant_ids' | 'referenced_posts' | 'sender_id'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
        'media.fields?': type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Media object.'),
      }),
    )
    .output(GetDirectMessagesEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2DmEventsEventId: t.procedure
    .input(
      type({
        event_id: type('string').and(/^[0-9]{1,19}$/),
        'dm_event.fields?': type(
          type(
            "'attachments' | 'created_at' | 'dm_conversation_id' | 'entities' | 'event_type' | 'id' | 'text'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a DmEvent object.'),
        'expansions?': type(
          type(
            "'attachments.media_keys' | 'attachments.media_keys' | 'participant_ids' | 'referenced_posts' | 'sender_id'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
        'media.fields?': type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Media object.'),
      }),
    )
    .output(GetDirectMessagesEventsByIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2DmEventsEventId: t.procedure
    .input(type({ event_id: type('string').and(/^[0-9]{1,19}$/) }))
    .output(DeleteDirectMessagesEventsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2LikesComplianceStream: t.procedure
    .input(
      type({
        'backfill_minutes?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(StreamLikesComplianceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2LikesFirehoseStream: t.procedure
    .input(
      type({
        'backfill_minutes?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        partition:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 20',
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'like_with_tweet_author.fields?': type(
          type(
            "'attachments_media_keys' | 'created_at' | 'id' | 'liked_tweet_author_id' | 'liked_tweet_id' | 'timestamp_ms'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'expansions?': type(
          type("'attachments.media_keys' | 'liked_tweet_author_id' | 'liked_tweet_id'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'media.fields?': type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
        'tweet.fields?': type(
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
      }),
    )
    .output(StreamLikesFirehoseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2LikesSample10Stream: t.procedure
    .input(
      type({
        'backfill_minutes?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        partition:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2',
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'like_with_tweet_author.fields?': type(
          type(
            "'attachments_media_keys' | 'created_at' | 'id' | 'liked_tweet_author_id' | 'liked_tweet_id' | 'timestamp_ms'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'expansions?': type(
          type("'attachments.media_keys' | 'liked_tweet_author_id' | 'liked_tweet_id'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'media.fields?': type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
        'tweet.fields?': type(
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
      }),
    )
    .output(StreamLikesSample10ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2Lists: t.procedure
    .input(CreateListsRequestSchema)
    .output(CreateListsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ListsId: t.procedure
    .input(
      type({
        id: ListIdSchema,
        'list.fields?': type(
          type(
            "'created_at' | 'description' | 'follower_count' | 'id' | 'member_count' | 'name' | 'private'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a List object.'),
        'expansions?': type("'owner_id'[]")
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
      }),
    )
    .output(GetListsByIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2ListsId: t.procedure
    .input(
      type({
        id: ListIdSchema,
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('New description for the List (up to 100 characters).'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
          .describe('New name for the List (1-25 characters).'),
        'private?': type('boolean').describe('Whether the List is private.'),
      }),
    )
    .output(UpdateListsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2ListsId: t.procedure
    .input(type({ id: ListIdSchema }))
    .output(DeleteListsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ListsIdFollowers: t.procedure
    .input(
      type({
        id: ListIdSchema,
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'pagination_token?': 'string',
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'expansions?': type(
          type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
      }),
    )
    .output(GetListsFollowersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ListsIdMembers: t.procedure
    .input(
      type({
        id: ListIdSchema,
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'pagination_token?': 'string',
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'expansions?': type(
          type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
      }),
    )
    .output(GetListsMembersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2ListsIdMembers: t.procedure
    .input(type({ id: ListIdSchema, user_id: type('string').and(/^[0-9]{1,19}$/) }))
    .output(AddListsMemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2ListsIdMembersUserId: t.procedure
    .input(type({ id: ListIdSchema, user_id: UserIdSchema }))
    .output(RemoveListsMemberByUserIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2ListsIdTweets: t.procedure
    .input(
      type({
        id: ListIdSchema,
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
        'expansions?': type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'media.fields?': type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Media object.'),
        'poll.fields?': type(
          type("'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Poll object.'),
        'place.fields?': type(
          type(
            "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Place object.'),
      }),
    )
    .output(GetListsPostsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2Media: t.procedure
    .input(
      type({
        media_keys: type(type(type('string').and(/^([0-9]+)_([0-9]+)$/)).array()).and(
          type('1 <= unknown[] <= 100'),
        ),
        'media.fields?': type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Media object.'),
      }),
    )
    .output(GetMediaByMediaKeysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2MediaAmplifyPosts: t.procedure
    .input(AddPostToAmplifyProgramsRequestSchema)
    .output(AddPostToAmplifyProgramsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2MediaAmplifyPrograms: t.procedure.output(GetAmplifyProgramsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get2MediaAmplifyProgramsProgramId: t.procedure
    .input(type({ program_id: type('string').and(/^[A-Za-z0-9_-]{1,64}$/) }))
    .output(GetAmplifyProgramResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2MediaAmplifyProgramsProgramIdPosts: t.procedure
    .input(type({ program_id: type('string').and(/^[A-Za-z0-9_-]{1,64}$/) }))
    .output(GetAmplifyProgramPostsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2MediaAnalytics: t.procedure
    .input(
      type({
        media_keys: type(type(type('string').and(/^([0-9]+)_([0-9]+)$/)).array()).and(
          type('1 <= unknown[] <= 100'),
        ),
        start_time: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        end_time: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'granularity?': "'hourly' | 'daily' | 'total'",
        'media_analytics.fields?': type(
          type(
            "'cta_url_clicks' | 'cta_watch_clicks' | 'media_key' | 'play_from_tap' | 'playback25' | 'playback50' | 'playback75' | 'playback_complete' | 'playback_start' | 'timestamp' | 'timestamped_metrics' | 'video_views' | 'watch_time_ms'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a MediaAnalytics object.'),
      }),
    )
    .output(GetMediaAnalyticsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2MediaLibrary: t.procedure
    .input(AddMediaToLibraryRequestSchema)
    .output(AddMediaToLibraryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2MediaLibraryCategories: t.procedure
    .input(type({ 'lang?': type('string').and(/^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*$/) }))
    .output(GetMediaLibraryCategoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2MediaLibraryMediaKey: t.procedure
    .input(
      type({
        media_key: type('string').and(/^[0-9]+_[0-9]+$/),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('Description shown with the video in the player card.'),
        'label?': type('string').describe('Label of the item in the library.'),
        'monetization?': UpdateMediaInLibraryMonetizationSchema.describe(
          'Monetization settings. Videos only.',
        ),
        'name?': type('string').describe('Name of the item in the library.'),
        'title?': type('string')
          .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
          .describe('Title shown with the video in the player card.'),
      }),
    )
    .output(UpdateMediaInLibraryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2MediaLibraryMediaKey: t.procedure
    .input(type({ media_key: type('string').and(/^[0-9]+_[0-9]+$/) }))
    .output(RemoveMediaFromLibraryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2MediaMetadata: t.procedure
    .input(CreateMediaMetadataRequestSchema)
    .output(CreateMediaMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2MediaSubtitles: t.procedure
    .input(CreateMediaSubtitlesRequestSchema)
    .output(CreateMediaSubtitlesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2MediaSubtitles: t.procedure
    .input(DeleteMediaSubtitlesRequestSchema)
    .output(DeleteMediaSubtitlesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2MediaUpload: t.procedure
    .input(type({ media_id: MediaIdSchema, 'command?': "'STATUS'" }))
    .output(GetMediaUploadStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2MediaUpload: t.procedure
    .input(MediaUploadRequestSchema)
    .output(MediaUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2MediaUploadInitialize: t.procedure
    .input(InitializeMediaUploadRequestSchema)
    .output(InitializeMediaUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2MediaUploadIdAppend: t.procedure
    .input(
      type({
        id: type('string').and(/^[0-9]{1,19}$/),
        media: type('File | string').describe(
          'One segment of the file: base64-encoded in JSON bodies, raw bytes in multipart bodies.',
        ),
        segment_index: type('number.integer >= 0 & number.integer <= 9999').describe(
          "The segment's position in the file, counting from 0.",
        ),
      }),
    )
    .output(AppendMediaUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2MediaUploadIdFinalize: t.procedure
    .input(type({ id: type('string').and(/^[0-9]{1,19}$/) }))
    .output(FinalizeMediaUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2MediaMediaKey: t.procedure
    .input(
      type({
        media_key: type('string').and(/^([0-9]+)_([0-9]+)$/),
        'media.fields?': type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Media object.'),
      }),
    )
    .output(GetMediaByMediaKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2NewsSearch: t.procedure
    .input(
      type({
        query: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'max_age_hours?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 720',
        'news.fields?': type(
          type(
            "'category' | 'cluster_posts_results' | 'contexts' | 'contexts' | 'contexts' | 'contexts' | 'disclaimer' | 'hook' | 'id' | 'keywords' | 'name' | 'summary' | 'updated_at'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a News object.'),
      }),
    )
    .output(SearchNewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2NewsId: t.procedure
    .input(
      type({
        id: type('string').and(/^[0-9]{1,19}$/),
        'news.fields?': type(
          type(
            "'category' | 'cluster_posts_results' | 'contexts' | 'contexts' | 'contexts' | 'contexts' | 'disclaimer' | 'hook' | 'id' | 'keywords' | 'name' | 'summary' | 'updated_at'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a News object.'),
      }),
    )
    .output(GetNewsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2Notes: t.procedure
    .input(CreateCommunityNotesRequestSchema)
    .output(CreateCommunityNotesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2NotesEvaluate: t.procedure
    .input(EvaluateCommunityNotesRequestSchema)
    .output(EvaluateCommunityNotesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2NotesSearchNotesWritten: t.procedure
    .input(
      type({
        test_mode: 'boolean',
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'pagination_token?': 'string',
        'note.fields?': type(
          type("'id' | 'info' | 'scoring_status' | 'status' | 'test_result'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Note object.'),
      }),
    )
    .output(SearchCommunityNotesWrittenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2NotesSearchPostsEligibleForNotes: t.procedure
    .input(
      type({
        test_mode: 'boolean',
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'pagination_token?': 'string',
        'post_selection?': 'string',
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
        'expansions?': type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'media.fields?': type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Media object.'),
        'poll.fields?': type(
          type("'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Poll object.'),
        'place.fields?': type(
          type(
            "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Place object.'),
      }),
    )
    .output(SearchEligiblePostsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2NotesId: t.procedure
    .input(type({ id: NoteIdSchema }))
    .output(DeleteCommunityNotesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2OpenapiJson: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get2PostsDrafts: t.procedure
    .input(
      type({
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'pagination_token?': type('string').and(/^[0-9]{1,19}$/),
      }),
    )
    .output(GetPostDraftsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2PostsDrafts: t.procedure
    .input(CreatePostDraftRequestSchema)
    .output(CreatePostDraftResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2PostsDraftsId: t.procedure
    .input(type({ id: type('string').and(/^[0-9]{1,19}$/) }))
    .output(DeletePostDraftResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2Region: t.procedure.output(GetRegionResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get2Sources: t.procedure.output(ListSourcesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post2Sources: t.procedure
    .input(CreateSourceRequestSchema)
    .output(CreateSourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2SourcesId: t.procedure
    .input(type({ id: 'string' }))
    .output(GetSourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2SourcesId: t.procedure
    .input(
      type({
        id: 'string',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('New label for the source.'),
      }),
    )
    .output(UpdateSourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2SourcesId: t.procedure
    .input(type({ id: 'string' }))
    .output(DeleteSourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2SourcesIdStreamKey: t.procedure
    .input(type({ id: 'string' }))
    .output(GetSourceStreamKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2Spaces: t.procedure
    .input(
      type({
        ids: type(type(type('string').and(/^[a-zA-Z0-9]{1,24}$/)).array()).and(
          type('1 <= unknown[] <= 100'),
        ),
        'space.fields?': type(
          type(
            "'created_at' | 'ended_at' | 'id' | 'is_ticketed' | 'lang' | 'participant_count' | 'scheduled_start' | 'started_at' | 'state' | 'subscriber_count' | 'title' | 'updated_at'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Space object.'),
        'expansions?': type(
          type(
            "'creator_id' | 'host_ids' | 'invited_user_ids' | 'speaker_ids' | 'topic_ids'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'topic.fields?': type(type("'description' | 'id' | 'name'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Topic object.'),
      }),
    )
    .output(GetSpacesByIdsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2SpacesByCreatorIds: t.procedure
    .input(
      type({
        user_ids: type(type(type('string').and(/^[0-9]{1,19}$/)).array()).and(
          type('1 <= unknown[] <= 100'),
        ),
        'space.fields?': type(
          type(
            "'created_at' | 'ended_at' | 'id' | 'is_ticketed' | 'lang' | 'participant_count' | 'scheduled_start' | 'started_at' | 'state' | 'subscriber_count' | 'title' | 'updated_at'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Space object.'),
        'expansions?': type(
          type(
            "'creator_id' | 'host_ids' | 'invited_user_ids' | 'speaker_ids' | 'topic_ids'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'topic.fields?': type(type("'description' | 'id' | 'name'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Topic object.'),
      }),
    )
    .output(GetSpacesByCreatorIdsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2SpacesSearch: t.procedure
    .input(
      type({
        query: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'state?': "'live' | 'scheduled' | 'all'",
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'space.fields?': type(
          type(
            "'created_at' | 'ended_at' | 'id' | 'is_ticketed' | 'lang' | 'participant_count' | 'scheduled_start' | 'started_at' | 'state' | 'subscriber_count' | 'title' | 'updated_at'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Space object.'),
        'expansions?': type(
          type(
            "'creator_id' | 'host_ids' | 'invited_user_ids' | 'speaker_ids' | 'topic_ids'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'topic.fields?': type(type("'description' | 'id' | 'name'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Topic object.'),
      }),
    )
    .output(SearchSpacesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2SpacesId: t.procedure
    .input(
      type({
        id: type('string').and(/^[a-zA-Z0-9]{1,24}$/),
        'space.fields?': type(
          type(
            "'created_at' | 'ended_at' | 'id' | 'is_ticketed' | 'lang' | 'participant_count' | 'scheduled_start' | 'started_at' | 'state' | 'subscriber_count' | 'title' | 'updated_at'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Space object.'),
        'expansions?': type(
          type(
            "'creator_id' | 'host_ids' | 'invited_user_ids' | 'speaker_ids' | 'topic_ids'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'topic.fields?': type(type("'description' | 'id' | 'name'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Topic object.'),
      }),
    )
    .output(GetSpacesByIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2SpacesIdBuyers: t.procedure
    .input(
      type({
        id: type('string').and(/^[a-zA-Z0-9]{1,24}$/),
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'),
        ),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'expansions?': type(
          type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
      }),
    )
    .output(GetSpacesBuyersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2SpacesIdTweets: t.procedure
    .input(
      type({
        id: type('string').and(/^[a-zA-Z0-9]{1,24}$/),
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'pagination_token?': 'string',
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
        'expansions?': type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'media.fields?': type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Media object.'),
        'poll.fields?': type(
          type("'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Poll object.'),
        'place.fields?': type(
          type(
            "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Place object.'),
      }),
    )
    .output(GetSpacesPostsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TrendsByWoeidWoeid: t.procedure
    .input(
      type({
        woeid: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max_trends?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 50',
        'trend.fields?': type(type("'trend_name' | 'tweet_count'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Trend object.'),
      }),
    )
    .output(GetTrendsByWoeidResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TrendsLocations: t.procedure
    .input(
      type({
        'trend_location.fields?': type(
          type(
            "'country' | 'country_code' | 'name' | 'parent_id' | 'place_type' | 'woeid'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a TrendLocation object.'),
      }),
    )
    .output(GetTrendsLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2Tweets: t.procedure
    .input(
      type({
        ids: type(type(PostIdSchema).array()).and(type('1 <= unknown[] <= 100')),
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
        'expansions?': type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'media.fields?': type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Media object.'),
        'poll.fields?': type(
          type("'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Poll object.'),
        'place.fields?': type(
          type(
            "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Place object.'),
      }),
    )
    .output(GetPostsByIdsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2Tweets: t.procedure
    .input(CreatePostsRequestSchema)
    .output(CreatePostsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsAnalytics: t.procedure
    .input(
      type({
        ids: type(type(AnalyticsIdSchema).array()).and(type('1 <= unknown[] <= 100')),
        start_time: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        end_time: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'granularity?': "'hourly' | 'weekly' | 'daily' | 'total'",
        'analytics.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Analytics object.'),
      }),
    )
    .output(GetPostsAnalyticsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsComplianceStream: t.procedure
    .input(
      type({
        'backfill_minutes?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        partition:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 4',
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(StreamPostsComplianceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsCountsAll: t.procedure
    .input(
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
    )
    .output(GetPostsCountsAllResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsCountsRecent: t.procedure
    .input(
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
    )
    .output(GetPostsCountsRecentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsFirehoseStream: t.procedure
    .input(
      type({
        'backfill_minutes?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        'tweet.fields?': type(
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
        'expansions?': type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'entities.note.mentions.username' | 'referenced_tweets.id' | 'referenced_tweets.id.attachments.media_keys' | 'referenced_tweets.id.author_id'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'media.fields?': type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'poll.fields?': type(
          type("'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
        'place.fields?': type(
          type(
            "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        partition:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 20',
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(StreamPostsFirehoseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsFirehoseStreamLangEn: t.procedure
    .input(
      type({
        'backfill_minutes?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        'tweet.fields?': type(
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
        'expansions?': type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'entities.note.mentions.username' | 'referenced_tweets.id' | 'referenced_tweets.id.attachments.media_keys' | 'referenced_tweets.id.author_id'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'media.fields?': type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'poll.fields?': type(
          type("'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
        'place.fields?': type(
          type(
            "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        partition:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 8',
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(StreamPostsFirehoseEnResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsFirehoseStreamLangJa: t.procedure
    .input(
      type({
        'backfill_minutes?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        'tweet.fields?': type(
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
        'expansions?': type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'entities.note.mentions.username' | 'referenced_tweets.id' | 'referenced_tweets.id.attachments.media_keys' | 'referenced_tweets.id.author_id'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'media.fields?': type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'poll.fields?': type(
          type("'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
        'place.fields?': type(
          type(
            "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        partition:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2',
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(StreamPostsFirehoseJaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsFirehoseStreamLangKo: t.procedure
    .input(
      type({
        'backfill_minutes?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        'tweet.fields?': type(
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
        'expansions?': type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'entities.note.mentions.username' | 'referenced_tweets.id' | 'referenced_tweets.id.attachments.media_keys' | 'referenced_tweets.id.author_id'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'media.fields?': type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'poll.fields?': type(
          type("'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
        'place.fields?': type(
          type(
            "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        partition:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2',
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(StreamPostsFirehoseKoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsFirehoseStreamLangPt: t.procedure
    .input(
      type({
        'backfill_minutes?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        'tweet.fields?': type(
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
        'expansions?': type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'entities.note.mentions.username' | 'referenced_tweets.id' | 'referenced_tweets.id.attachments.media_keys' | 'referenced_tweets.id.author_id'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'media.fields?': type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'poll.fields?': type(
          type("'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
        'place.fields?': type(
          type(
            "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        partition:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2',
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(StreamPostsFirehosePtResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsLabelStream: t.procedure
    .input(
      type({
        'backfill_minutes?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(StreamLabelsComplianceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsSampleStream: t.procedure
    .input(
      type({
        'backfill_minutes?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        'tweet.fields?': type(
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
        'expansions?': type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'entities.note.mentions.username' | 'referenced_tweets.id' | 'referenced_tweets.id.attachments.media_keys' | 'referenced_tweets.id.author_id'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'media.fields?': type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'poll.fields?': type(
          type("'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
        'place.fields?': type(
          type(
            "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(StreamPostsSampleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsSample10Stream: t.procedure
    .input(
      type({
        'backfill_minutes?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        'tweet.fields?': type(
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
        'expansions?': type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'entities.note.mentions.username' | 'referenced_tweets.id' | 'referenced_tweets.id.attachments.media_keys' | 'referenced_tweets.id.author_id'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'media.fields?': type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'poll.fields?': type(
          type("'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
        'place.fields?': type(
          type(
            "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        partition:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2',
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(StreamPostsSample10ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsSearchAll: t.procedure
    .input(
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
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 10 & number.integer <= 500',
        'next_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'sort_order?': "'recency' | 'relevancy'",
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
        'expansions?': type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'media.fields?': type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Media object.'),
        'poll.fields?': type(
          type("'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Poll object.'),
        'place.fields?': type(
          type(
            "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Place object.'),
      }),
    )
    .output(SearchPostsAllResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsSearchRecent: t.procedure
    .input(
      type({
        query: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 10 & number.integer <= 100',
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
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
        'expansions?': type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'media.fields?': type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Media object.'),
        'poll.fields?': type(
          type("'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Poll object.'),
        'place.fields?': type(
          type(
            "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Place object.'),
      }),
    )
    .output(SearchPostsRecentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsSearchStream: t.procedure
    .input(
      type({
        'backfill_minutes?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'tweet.fields?': type(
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
        'expansions?': type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'entities.note.mentions.username' | 'referenced_tweets.id' | 'referenced_tweets.id.attachments.media_keys' | 'referenced_tweets.id.author_id'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'media.fields?': type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'poll.fields?': type(
          type("'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
        'place.fields?': type(
          type(
            "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(StreamPostsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsSearchStreamRules: t.procedure
    .input(
      type({
        'ids?': type(type(type('string').and(/^[0-9]{1,19}$/)).array()).and(
          type('unknown[] <= 1000'),
        ),
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length === 16 || ctx.mustBe('exactly 16 characters'),
        ),
      }),
    )
    .output(GetRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2TweetsSearchStreamRules: t.procedure
    .input(
      type({
        'dry_run?': 'boolean',
        'delete_all?': 'boolean',
        'add?': type(UpdateRulesAddSchema).array().describe('Rules to add.'),
        'delete?': UpdateRulesDeleteSchema.describe('Rules to delete by id or by value.'),
      }),
    )
    .output(UpdateRulesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsSearchStreamRulesCounts: t.procedure
    .input(type({ 'rules_count.fields?': 'string' }))
    .output(GetRuleCountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsSearchWebhooks: t.procedure.output(GetWebhooksStreamLinksResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post2TweetsSearchWebhooksWebhookId: t.procedure
    .input(type({ webhook_id: type('string').and(/^[0-9]{1,19}$/) }))
    .output(CreateWebhooksStreamLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2TweetsSearchWebhooksWebhookId: t.procedure
    .input(type({ webhook_id: type('string').and(/^[0-9]{1,19}$/) }))
    .output(DeleteWebhooksStreamLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsId: t.procedure
    .input(
      type({
        id: PostIdSchema,
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
        'expansions?': type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'media.fields?': type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Media object.'),
        'poll.fields?': type(
          type("'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Poll object.'),
        'place.fields?': type(
          type(
            "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Place object.'),
      }),
    )
    .output(GetPostsByIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2TweetsId: t.procedure
    .input(type({ id: PostIdSchema }))
    .output(DeletePostsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsIdLikingUsers: t.procedure
    .input(
      type({
        id: PostIdSchema,
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'expansions?': type(
          type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
      }),
    )
    .output(GetPostsLikingUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsIdQuoteTweets: t.procedure
    .input(
      type({
        id: PostIdSchema,
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 10 & number.integer <= 100',
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'exclude?': type(type("'replies' | 'retweets'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
        'expansions?': type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'media.fields?': type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Media object.'),
        'poll.fields?': type(
          type("'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Poll object.'),
        'place.fields?': type(
          type(
            "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Place object.'),
      }),
    )
    .output(GetPostsQuotedPostsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsIdRetweetedBy: t.procedure
    .input(
      type({
        id: PostIdSchema,
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'expansions?': type(
          type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
      }),
    )
    .output(GetPostsRepostedByResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2TweetsIdRetweets: t.procedure
    .input(
      type({
        id: PostIdSchema,
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
        'expansions?': type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'media.fields?': type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Media object.'),
        'poll.fields?': type(
          type("'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Poll object.'),
        'place.fields?': type(
          type(
            "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Place object.'),
      }),
    )
    .output(GetPostsRepostsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2TweetsTweetIdHidden: t.procedure
    .input(
      type({
        tweet_id: PostIdSchema,
        hidden: type('boolean').describe('Whether the reply should be hidden.'),
      }),
    )
    .output(HidePostsReplyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsageCredits: t.procedure.output(GetUsageCreditsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get2UsageTweets: t.procedure
    .input(
      type({
        'days?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 90',
        'usage.fields?': type(
          type(
            "'cap_reset_day' | 'daily_client_app_usage' | 'daily_project_usage' | 'project_cap' | 'project_id' | 'project_usage'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Usage object.'),
      }),
    )
    .output(GetUsageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2Users: t.procedure
    .input(
      type({
        ids: type(type(UserIdSchema).array()).and(type('1 <= unknown[] <= 100')),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'expansions?': type(
          type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
      }),
    )
    .output(GetUsersByIdsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersBy: t.procedure
    .input(
      type({
        usernames: type(type(type('string').and(/^[A-Za-z0-9_]{1,15}$/)).array()).and(
          type('1 <= unknown[] <= 100'),
        ),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'expansions?': type(
          type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
      }),
    )
    .output(GetUsersByUsernamesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersByUsernameUsername: t.procedure
    .input(
      type({
        username: type('string').and(/^[A-Za-z0-9_]{1,15}$/),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'expansions?': type(
          type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
      }),
    )
    .output(GetUsersByUsernameResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersComplianceStream: t.procedure
    .input(
      type({
        'backfill_minutes?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        partition:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 4',
        'start_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(StreamUsersComplianceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersMe: t.procedure
    .input(
      type({
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'expansions?': type(
          type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
      }),
    )
    .output(GetUsersMeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersMeFollowers: t.procedure
    .input(
      type({
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'),
        ),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'expansions?': type(
          type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
      }),
    )
    .output(GetUsersMeFollowersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersMeFollowing: t.procedure
    .input(
      type({
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'),
        ),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'expansions?': type(
          type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
      }),
    )
    .output(GetUsersMeFollowingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersPersonalizedTrends: t.procedure
    .input(
      type({
        'personalized_trend.fields?': type(
          type("'category' | 'post_count' | 'trend_name' | 'trending_since'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a PersonalizedTrend object.'),
      }),
    )
    .output(GetTrendsPersonalizedTrendsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersPublicKeys: t.procedure
    .input(
      type({
        ids: type(type(PublicKeyIdSchema).array()).and(type('1 <= unknown[] <= 100')),
        'public_key.fields?': type(
          type(
            "'identity_public_key_signature' | 'juicebox_config' | 'public_key' | 'public_key_version' | 'signing_public_key' | 'user_id'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a PublicKey object.'),
      }),
    )
    .output(GetUsersPublicKeysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersRepostsOfMe: t.procedure
    .input(
      type({
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
        'expansions?': type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'media.fields?': type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Media object.'),
        'poll.fields?': type(
          type("'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Poll object.'),
        'place.fields?': type(
          type(
            "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Place object.'),
      }),
    )
    .output(GetUsersRepostsOfMeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersSearch: t.procedure
    .input(
      type({
        query: type('string')
          .and(/^[\p{L}\p{M}\p{N}\p{Zs}_'’.@&"-]+$/u)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        'next_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'expansions?': type(
          type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
      }),
    )
    .output(SearchUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersId: t.procedure
    .input(
      type({
        id: UserIdSchema,
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'expansions?': type(
          type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
      }),
    )
    .output(GetUsersByIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdAffiliates: t.procedure
    .input(
      type({
        id: UserIdSchema,
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        'pagination_token?': 'string',
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'expansions?': type(
          type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
      }),
    )
    .output(GetUsersAffiliatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdBlocking: t.procedure
    .input(
      type({
        id: UserIdSchema,
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'),
        ),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'expansions?': type(
          type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
      }),
    )
    .output(GetUsersBlockingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdBlocking: t.procedure
    .input(type({ id: UserIdSchema, target_user_id: type('string').and(/^[0-9]{1,19}$/) }))
    .output(UsersIdBlockResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdBookmarks: t.procedure
    .input(
      type({
        id: UserIdSchema,
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
        'expansions?': type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'media.fields?': type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Media object.'),
        'poll.fields?': type(
          type("'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Poll object.'),
        'place.fields?': type(
          type(
            "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Place object.'),
      }),
    )
    .output(GetUsersBookmarksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdBookmarks: t.procedure
    .input(
      type({
        id: UserIdSchema,
        'folder_id?': type('string')
          .and(/^[0-9]{1,19}$/)
          .describe(
            "Optional ID of the Bookmark folder to add the Post(s) to. When omitted, Posts are added to the user's top-level Bookmarks only. A bulk request uses this one folder for every ID.",
          ),
        'tweet_id?': type('string')
          .and(/^[0-9]{1,19}$/)
          .describe(
            "The ID of the Post to add to the user's Bookmarks. Mutually exclusive with `tweet_ids`.",
          ),
        'tweet_ids?': type(type(type('string').and(/^[0-9]{1,19}$/)).array())
          .and(type('1 <= unknown[] <= 25'))
          .describe(
            "Post IDs to add to the user's Bookmarks. At most 25. Mutually exclusive with `tweet_id`.",
          ),
      }),
    )
    .output(CreateUsersBookmarkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdBookmarksFolders: t.procedure
    .input(
      type({
        id: UserIdSchema,
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(GetUsersBookmarkFoldersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdBookmarksFolders: t.procedure
    .input(
      type({
        id: UserIdSchema,
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
          .describe('Name of the Bookmark folder (1-25 characters).'),
      }),
    )
    .output(CreateUsersBookmarkFolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdBookmarksFoldersFolderId: t.procedure
    .input(
      type({
        id: UserIdSchema,
        folder_id: type('string').and(/^[0-9]{1,19}$/),
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'pagination_token?': 'string',
      }),
    )
    .output(GetUsersBookmarksByFolderIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersIdBookmarksTweetId: t.procedure
    .input(type({ id: UserIdSchema, tweet_id: PostIdSchema }))
    .output(DeleteUsersBookmarkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdBroadcasts: t.procedure
    .input(type({ id: UserIdSchema, 'pagination_token?': 'string' }))
    .output(ListUserBroadcastsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdBroadcasts: t.procedure
    .input(
      type({
        id: UserIdSchema,
        'is_low_latency?': type('boolean | string | number.integer').describe('Ignored.'),
        'region?': type('string').describe('Ignored: the source sets the region.'),
        source_id: type('string')
          .and(/^[a-zA-Z0-9]{1,32}$/)
          .describe("The source's `rtmp_stream_key`."),
      }),
    )
    .output(CreateUserBroadcastResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdBroadcastsBroadcastId: t.procedure
    .input(type({ id: UserIdSchema, broadcast_id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) }))
    .output(GetUserBroadcastResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersIdBroadcastsBroadcastId: t.procedure
    .input(type({ id: UserIdSchema, broadcast_id: type('string').and(/^[a-zA-Z0-9]{1,24}$/) }))
    .output(DeleteUserBroadcastResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2UsersIdBroadcastsBroadcastIdState: t.procedure
    .input(
      type({
        id: UserIdSchema,
        broadcast_id: type('string').and(/^[a-zA-Z0-9]{1,24}$/),
        'chat_option?': type('number.integer | string').describe(
          "Who can chat: 0 default, 1 chat off, 2 everyone, 3 verified accounts, 4 accounts the host follows, 5 the host's subscribers, 6 accounts followed by an account the host follows. A numeric string is also accepted. `PUBLISH` only.",
        ),
        'locale?': type('string').describe('Broadcast language. `PUBLISH` only.'),
        'should_not_tweet?': type('boolean | string | number.integer').describe(
          'Skip the announcing Post. Unset keeps the broadcast\'s setting, which defaults to posting. `"true"`, `"false"`, `1` and `0` are also accepted. `PUBLISH` only.',
        ),
        state: type('string').describe('`PUBLISH` or `END`.'),
        'title?': type('string').describe('Broadcast title. `PUBLISH` only.'),
      }),
    )
    .output(UpdateUserBroadcastStateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdDmBlock: t.procedure
    .input(type({ id: UserIdSchema }))
    .output(BlockUsersDmsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdDmUnblock: t.procedure
    .input(type({ id: UserIdSchema }))
    .output(UnblockUsersDmsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdFollowedLists: t.procedure
    .input(
      type({
        id: UserIdSchema,
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'pagination_token?': 'string',
        'list.fields?': type(
          type(
            "'created_at' | 'description' | 'follower_count' | 'id' | 'member_count' | 'name' | 'private'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a List object.'),
        'expansions?': type("'owner_id'[]")
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
      }),
    )
    .output(GetUsersFollowedListsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdFollowedLists: t.procedure
    .input(type({ id: UserIdSchema, list_id: type('string').and(/^[0-9]{1,19}$/) }))
    .output(FollowListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersIdFollowedListsListId: t.procedure
    .input(type({ id: UserIdSchema, list_id: ListIdSchema }))
    .output(UnfollowListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdFollowers: t.procedure
    .input(
      type({
        id: UserIdSchema,
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'),
        ),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'expansions?': type(
          type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
      }),
    )
    .output(GetUsersFollowersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdFollowing: t.procedure
    .input(
      type({
        id: UserIdSchema,
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'),
        ),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'expansions?': type(
          type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
      }),
    )
    .output(GetUsersFollowingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdFollowing: t.procedure
    .input(type({ id: UserIdSchema, target_user_id: type('string').and(/^[0-9]{1,19}$/) }))
    .output(FollowUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdLikedTweets: t.procedure
    .input(
      type({
        id: UserIdSchema,
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 5 & number.integer <= 100',
        'pagination_token?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
        'expansions?': type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'media.fields?': type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Media object.'),
        'poll.fields?': type(
          type("'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Poll object.'),
        'place.fields?': type(
          type(
            "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Place object.'),
      }),
    )
    .output(GetUsersLikedPostsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdLikes: t.procedure
    .input(type({ id: UserIdSchema, tweet_id: type('string').and(/^[0-9]{1,19}$/) }))
    .output(LikePostResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersIdLikesTweetId: t.procedure
    .input(type({ id: UserIdSchema, tweet_id: PostIdSchema }))
    .output(UnlikePostResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdListMemberships: t.procedure
    .input(
      type({
        id: UserIdSchema,
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'pagination_token?': 'string',
        'list.fields?': type(
          type(
            "'created_at' | 'description' | 'follower_count' | 'id' | 'member_count' | 'name' | 'private'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a List object.'),
        'expansions?': type("'owner_id'[]")
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
      }),
    )
    .output(GetUsersListMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdMentions: t.procedure
    .input(
      type({
        id: UserIdSchema,
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 5 & number.integer <= 100',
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
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
        'expansions?': type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'media.fields?': type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Media object.'),
        'poll.fields?': type(
          type("'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Poll object.'),
        'place.fields?': type(
          type(
            "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Place object.'),
      }),
    )
    .output(GetUsersMentionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdMuting: t.procedure
    .input(
      type({
        id: UserIdSchema,
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        'pagination_token?': 'string',
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'expansions?': type(
          type("'affiliation' | 'most_recent_post_id' | 'pinned_post_id'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
      }),
    )
    .output(GetUsersMutingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdMuting: t.procedure
    .input(type({ id: UserIdSchema, target_user_id: type('string').and(/^[0-9]{1,19}$/) }))
    .output(MuteUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdOwnedLists: t.procedure
    .input(
      type({
        id: UserIdSchema,
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'pagination_token?': 'string',
        'list.fields?': type(
          type(
            "'created_at' | 'description' | 'follower_count' | 'id' | 'member_count' | 'name' | 'private'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a List object.'),
        'expansions?': type("'owner_id'[]")
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
      }),
    )
    .output(GetUsersOwnedListsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdPinnedLists: t.procedure
    .input(
      type({
        id: UserIdSchema,
        'list.fields?': type(
          type(
            "'created_at' | 'description' | 'follower_count' | 'id' | 'member_count' | 'name' | 'private'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a List object.'),
        'expansions?': type("'owner_id'[]")
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
      }),
    )
    .output(GetUsersPinnedListsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdPinnedLists: t.procedure
    .input(type({ id: UserIdSchema, list_id: type('string').and(/^[0-9]{1,19}$/) }))
    .output(PinListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersIdPinnedListsListId: t.procedure
    .input(type({ id: UserIdSchema, list_id: ListIdSchema }))
    .output(UnpinListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdPublicKeys: t.procedure
    .input(
      type({
        id: UserIdSchema,
        'public_key.fields?': type(
          type(
            "'identity_public_key_signature' | 'juicebox_config' | 'public_key' | 'public_key_version' | 'signing_public_key' | 'user_id'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a PublicKey object.'),
      }),
    )
    .output(GetUsersPublicKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdPublicKeys: t.procedure
    .input(
      type({
        id: UserIdSchema,
        public_key: AddUserPublicKeyPublicKeySchema.describe('Public key registration payload.'),
      }),
    )
    .output(AddUserPublicKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdRetweets: t.procedure
    .input(type({ id: UserIdSchema, tweet_id: type('string').and(/^[0-9]{1,19}$/) }))
    .output(RepostPostResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersIdRetweetsSourceTweetId: t.procedure
    .input(type({ id: UserIdSchema, source_tweet_id: type('string').and(/^[0-9]{1,19}$/) }))
    .output(UnrepostPostResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdSources: t.procedure
    .input(type({ id: UserIdSchema }))
    .output(ListUserSourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2UsersIdSources: t.procedure
    .input(
      type({
        id: UserIdSchema,
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Label for the source.'),
        'region?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'Ingest data center, `atla` or `pdxa` (default). The AWS regions us-west-1 and us-west-2 map to `pdxa`; us-east-1, us-east-2, ca-central-1, sa-east-1, eu-west-1, eu-west-2, eu-west-3, eu-central-1, eu-north-1, ap-south-1, ap-northeast-1, ap-northeast-2, ap-southeast-1 and ap-southeast-2 map to `atla`.',
          ),
      }),
    )
    .output(CreateUserSourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdSourcesSourceId: t.procedure
    .input(type({ id: UserIdSchema, source_id: type('string').and(/^[a-zA-Z0-9]{1,32}$/) }))
    .output(GetUserSourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2UsersIdSourcesSourceId: t.procedure
    .input(
      type({
        id: UserIdSchema,
        source_id: type('string').and(/^[a-zA-Z0-9]{1,32}$/),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('New label for the source.'),
      }),
    )
    .output(UpdateUserSourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersIdSourcesSourceId: t.procedure
    .input(type({ id: UserIdSchema, source_id: type('string').and(/^[a-zA-Z0-9]{1,32}$/) }))
    .output(DeleteUserSourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdTimelinesReverseChronological: t.procedure
    .input(
      type({
        id: UserIdSchema,
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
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
        'exclude?': type("'replies' | 'retweets'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
        'expansions?': type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'media.fields?': type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Media object.'),
        'poll.fields?': type(
          type("'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Poll object.'),
        'place.fields?': type(
          type(
            "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Place object.'),
      }),
    )
    .output(GetUsersTimelineResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2UsersIdTweets: t.procedure
    .input(
      type({
        id: UserIdSchema,
        'max_results?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 5 & number.integer <= 100',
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
        'exclude?': type(type("'replies' | 'retweets'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'post.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Post object.'),
        'expansions?': type(
          type(
            "'article.cover_media' | 'article.media_entities' | 'attachments.media_keys' | 'attachments.media_source_tweet' | 'attachments.poll_ids' | 'author_id' | 'edit_history_post_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_posts' | 'username'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'user.fields?': type(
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
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a User object.'),
        'media.fields?': type(
          type(
            "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'revenue' | 'type' | 'url' | 'variants' | 'width'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Media object.'),
        'poll.fields?': type(
          type("'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'").array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Poll object.'),
        'place.fields?': type(
          type(
            "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a Place object.'),
      }),
    )
    .output(GetUsersPostsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersSourceUserIdBlockingTargetUserId: t.procedure
    .input(type({ source_user_id: UserIdSchema, target_user_id: UserIdSchema }))
    .output(UsersIdUnblockResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersSourceUserIdFollowingTargetUserId: t.procedure
    .input(type({ source_user_id: UserIdSchema, target_user_id: UserIdSchema }))
    .output(UnfollowUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2UsersSourceUserIdMutingTargetUserId: t.procedure
    .input(type({ source_user_id: UserIdSchema, target_user_id: UserIdSchema }))
    .output(UnmuteUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get2Webhooks: t.procedure
    .input(
      type({
        'webhook_config.fields?': type(type("'created_at' | 'id' | 'url' | 'valid'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('The fields available for a WebhookConfig object.'),
      }),
    )
    .output(GetWebhooksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2Webhooks: t.procedure
    .input(CreateWebhooksRequestSchema)
    .output(CreateWebhooksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post2WebhooksReplay: t.procedure
    .input(CreateWebhookReplayJobRequestSchema)
    .output(CreateWebhookReplayJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put2WebhooksWebhookId: t.procedure
    .input(type({ webhook_id: type('string').and(/^[0-9]{1,19}$/) }))
    .output(ValidateWebhooksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete2WebhooksWebhookId: t.procedure
    .input(type({ webhook_id: type('string').and(/^[0-9]{1,19}$/) }))
    .output(DeleteWebhooksResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
