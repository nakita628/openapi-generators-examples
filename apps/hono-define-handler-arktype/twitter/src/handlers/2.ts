import { Hono } from 'hono'
import {
  get2AccountHandler,
  post2AccountHandler,
  get2AccountActivitySubscriptionsCountHandler,
  get2AccountActivityWebhooksWebhookIdSubscriptionsAllHandler,
  post2AccountActivityWebhooksWebhookIdSubscriptionsAllHandler,
  get2AccountActivityWebhooksWebhookIdSubscriptionsAllListHandler,
  delete2AccountActivityWebhooksWebhookIdSubscriptionsUserIdAllHandler,
  get2ActivityStreamHandler,
  get2ActivitySubscriptionsHandler,
  post2ActivitySubscriptionsHandler,
  delete2ActivitySubscriptionsHandler,
  put2ActivitySubscriptionsSubscriptionIdHandler,
  delete2ActivitySubscriptionsSubscriptionIdHandler,
  post2ArticlesDraftHandler,
  post2ArticlesArticleIdPublishHandler,
  get2BotsHandler,
  post2BotsHandler,
  put2BotsIdHandler,
  delete2BotsIdHandler,
  post2BotsIdTokenHandler,
  delete2BotsIdTokenHandler,
  get2BroadcastsHandler,
  post2BroadcastsHandler,
  get2BroadcastsCategoriesHandler,
  get2BroadcastsChatModeratorsHandler,
  post2BroadcastsChatModeratorsHandler,
  delete2BroadcastsChatModeratorsUserIdHandler,
  get2BroadcastsChatMutesHandler,
  post2BroadcastsChatMutesHandler,
  delete2BroadcastsChatMutesUserIdHandler,
  get2BroadcastsScheduledHandler,
  post2BroadcastsScheduledHandler,
  get2BroadcastsScheduledIdHandler,
  put2BroadcastsScheduledIdHandler,
  delete2BroadcastsScheduledIdHandler,
  post2BroadcastsScheduledIdLiveHandler,
  get2BroadcastsIdHandler,
  put2BroadcastsIdHandler,
  delete2BroadcastsIdHandler,
  get2BroadcastsIdChatHandler,
  post2BroadcastsIdChatHandler,
  post2BroadcastsIdChatMutesHandler,
  delete2BroadcastsIdChatMutesUserIdHandler,
  delete2BroadcastsIdChatMessageIdHandler,
  put2BroadcastsIdStateHandler,
  post2CallsHandler,
  get2CallsScheduledHandler,
  post2CallsScheduledHandler,
  get2CallsScheduledIdHandler,
  put2CallsScheduledIdHandler,
  delete2CallsScheduledIdHandler,
  post2CallsScheduledIdRsvpHandler,
  get2CallsIdHandler,
  post2CallsIdJoinHandler,
  post2CallsIdLeaveHandler,
  get2ChatConversationsHandler,
  post2ChatConversationsGroupHandler,
  post2ChatConversationsGroupInitializeHandler,
  get2ChatConversationsIdHandler,
  put2ChatConversationsIdHandler,
  delete2ChatConversationsIdHandler,
  get2ChatConversationsIdAdminRequestsHandler,
  post2ChatConversationsIdAdminRequestsHandler,
  post2ChatConversationsIdAdminRequestsUserIdApproveHandler,
  post2ChatConversationsIdAdminRequestsUserIdRejectHandler,
  put2ChatConversationsIdAdminSettingsHandler,
  post2ChatConversationsIdAdminsHandler,
  post2ChatConversationsIdAdminsRemoveHandler,
  post2ChatConversationsIdArchiveHandler,
  delete2ChatConversationsIdArchiveHandler,
  post2ChatConversationsIdDeleteHandler,
  get2ChatConversationsIdEventsHandler,
  post2ChatConversationsIdInviteHandler,
  post2ChatConversationsIdInviteDisableHandler,
  get2ChatConversationsIdInvitesTokenHandler,
  post2ChatConversationsIdJoinRequestsHandler,
  post2ChatConversationsIdJoinRequestsRejectHandler,
  post2ChatConversationsIdKeysHandler,
  post2ChatConversationsIdMembersHandler,
  post2ChatConversationsIdMembersRemoveHandler,
  put2ChatConversationsIdMessageTtlHandler,
  post2ChatConversationsIdMessageTtlRemoveHandler,
  post2ChatConversationsIdMessagesHandler,
  post2ChatConversationsIdMessagesDeleteHandler,
  post2ChatConversationsIdMuteHandler,
  get2ChatConversationsIdPinnedMessagesHandler,
  post2ChatConversationsIdReadHandler,
  put2ChatConversationsIdScreenCaptureHandler,
  post2ChatConversationsIdTypingHandler,
  post2ChatConversationsIdUnarchiveHandler,
  post2ChatConversationsIdUnmuteHandler,
  post2ChatConversationsIdUnreadHandler,
  post2ChatMediaUploadInitializeHandler,
  post2ChatMediaUploadIdAppendHandler,
  post2ChatMediaUploadIdFinalizeHandler,
  get2ChatMediaIdMediaHashKeyHandler,
  get2ChatMessageRequestsHandler,
  get2ChatMessageRequestsIdHandler,
  post2ChatMessageRequestsIdAcceptHandler,
  get2ChatSettingsHandler,
  put2ChatSettingsHandler,
  get2CommunitiesSearchHandler,
  get2CommunitiesIdHandler,
  get2ComplianceJobsHandler,
  post2ComplianceJobsHandler,
  get2ComplianceJobsIdHandler,
  delete2ComplianceJobsIdHandler,
  get2ComplianceJobsIdDownloadHandler,
  put2ComplianceJobsIdUploadHandler,
  get2ConnectionsHandler,
  delete2ConnectionsHandler,
  delete2ConnectionsAllHandler,
  delete2ConnectionsEndpointIdHandler,
  post2DmConversationsHandler,
  get2DmConversationsMediaDmIdMediaIdResourceIdHandler,
  get2DmConversationsWithParticipantIdDmEventsHandler,
  post2DmConversationsWithParticipantIdMessagesHandler,
  post2DmConversationsDmConversationIdMessagesHandler,
  get2DmConversationsIdDmEventsHandler,
  get2DmEventsHandler,
  get2DmEventsEventIdHandler,
  delete2DmEventsEventIdHandler,
  get2LikesComplianceStreamHandler,
  get2LikesFirehoseStreamHandler,
  get2LikesSample10StreamHandler,
  post2ListsHandler,
  get2ListsIdHandler,
  put2ListsIdHandler,
  delete2ListsIdHandler,
  get2ListsIdFollowersHandler,
  get2ListsIdMembersHandler,
  post2ListsIdMembersHandler,
  delete2ListsIdMembersUserIdHandler,
  get2ListsIdTweetsHandler,
  get2MediaHandler,
  post2MediaAmplifyPostsHandler,
  get2MediaAmplifyProgramsHandler,
  get2MediaAmplifyProgramsProgramIdHandler,
  get2MediaAmplifyProgramsProgramIdPostsHandler,
  get2MediaAnalyticsHandler,
  post2MediaLibraryHandler,
  get2MediaLibraryCategoriesHandler,
  put2MediaLibraryMediaKeyHandler,
  delete2MediaLibraryMediaKeyHandler,
  post2MediaMetadataHandler,
  post2MediaSubtitlesHandler,
  delete2MediaSubtitlesHandler,
  get2MediaUploadHandler,
  post2MediaUploadHandler,
  post2MediaUploadInitializeHandler,
  post2MediaUploadIdAppendHandler,
  post2MediaUploadIdFinalizeHandler,
  get2MediaMediaKeyHandler,
  get2NewsSearchHandler,
  get2NewsIdHandler,
  post2NotesHandler,
  post2NotesEvaluateHandler,
  get2NotesSearchNotesWrittenHandler,
  get2NotesSearchPostsEligibleForNotesHandler,
  delete2NotesIdHandler,
  get2OpenapiJsonHandler,
  get2PostsDraftsHandler,
  post2PostsDraftsHandler,
  delete2PostsDraftsIdHandler,
  get2RegionHandler,
  get2SourcesHandler,
  post2SourcesHandler,
  get2SourcesIdHandler,
  put2SourcesIdHandler,
  delete2SourcesIdHandler,
  get2SourcesIdStreamKeyHandler,
  get2SpacesHandler,
  get2SpacesByCreatorIdsHandler,
  get2SpacesSearchHandler,
  get2SpacesIdHandler,
  get2SpacesIdBuyersHandler,
  get2SpacesIdTweetsHandler,
  get2TrendsByWoeidWoeidHandler,
  get2TrendsLocationsHandler,
  get2TweetsHandler,
  post2TweetsHandler,
  get2TweetsAnalyticsHandler,
  get2TweetsComplianceStreamHandler,
  get2TweetsCountsAllHandler,
  get2TweetsCountsRecentHandler,
  get2TweetsFirehoseStreamHandler,
  get2TweetsFirehoseStreamLangEnHandler,
  get2TweetsFirehoseStreamLangJaHandler,
  get2TweetsFirehoseStreamLangKoHandler,
  get2TweetsFirehoseStreamLangPtHandler,
  get2TweetsLabelStreamHandler,
  get2TweetsSampleStreamHandler,
  get2TweetsSample10StreamHandler,
  get2TweetsSearchAllHandler,
  get2TweetsSearchRecentHandler,
  get2TweetsSearchStreamHandler,
  get2TweetsSearchStreamRulesHandler,
  post2TweetsSearchStreamRulesHandler,
  get2TweetsSearchStreamRulesCountsHandler,
  get2TweetsSearchWebhooksHandler,
  post2TweetsSearchWebhooksWebhookIdHandler,
  delete2TweetsSearchWebhooksWebhookIdHandler,
  get2TweetsIdHandler,
  delete2TweetsIdHandler,
  get2TweetsIdLikingUsersHandler,
  get2TweetsIdQuoteTweetsHandler,
  get2TweetsIdRetweetedByHandler,
  get2TweetsIdRetweetsHandler,
  put2TweetsTweetIdHiddenHandler,
  get2UsageCreditsHandler,
  get2UsageTweetsHandler,
  get2UsersHandler,
  get2UsersByHandler,
  get2UsersByUsernameUsernameHandler,
  get2UsersComplianceStreamHandler,
  get2UsersMeHandler,
  get2UsersMeFollowersHandler,
  get2UsersMeFollowingHandler,
  get2UsersPersonalizedTrendsHandler,
  get2UsersPublicKeysHandler,
  get2UsersRepostsOfMeHandler,
  get2UsersSearchHandler,
  get2UsersIdHandler,
  get2UsersIdAffiliatesHandler,
  get2UsersIdBlockingHandler,
  post2UsersIdBlockingHandler,
  get2UsersIdBookmarksHandler,
  post2UsersIdBookmarksHandler,
  get2UsersIdBookmarksFoldersHandler,
  post2UsersIdBookmarksFoldersHandler,
  get2UsersIdBookmarksFoldersFolderIdHandler,
  delete2UsersIdBookmarksTweetIdHandler,
  get2UsersIdBroadcastsHandler,
  post2UsersIdBroadcastsHandler,
  get2UsersIdBroadcastsBroadcastIdHandler,
  delete2UsersIdBroadcastsBroadcastIdHandler,
  put2UsersIdBroadcastsBroadcastIdStateHandler,
  post2UsersIdDmBlockHandler,
  post2UsersIdDmUnblockHandler,
  get2UsersIdFollowedListsHandler,
  post2UsersIdFollowedListsHandler,
  delete2UsersIdFollowedListsListIdHandler,
  get2UsersIdFollowersHandler,
  get2UsersIdFollowingHandler,
  post2UsersIdFollowingHandler,
  get2UsersIdLikedTweetsHandler,
  post2UsersIdLikesHandler,
  delete2UsersIdLikesTweetIdHandler,
  get2UsersIdListMembershipsHandler,
  get2UsersIdMentionsHandler,
  get2UsersIdMutingHandler,
  post2UsersIdMutingHandler,
  get2UsersIdOwnedListsHandler,
  get2UsersIdPinnedListsHandler,
  post2UsersIdPinnedListsHandler,
  delete2UsersIdPinnedListsListIdHandler,
  get2UsersIdPublicKeysHandler,
  post2UsersIdPublicKeysHandler,
  post2UsersIdRetweetsHandler,
  delete2UsersIdRetweetsSourceTweetIdHandler,
  get2UsersIdSourcesHandler,
  post2UsersIdSourcesHandler,
  get2UsersIdSourcesSourceIdHandler,
  put2UsersIdSourcesSourceIdHandler,
  delete2UsersIdSourcesSourceIdHandler,
  get2UsersIdTimelinesReverseChronologicalHandler,
  get2UsersIdTweetsHandler,
  delete2UsersSourceUserIdBlockingTargetUserIdHandler,
  delete2UsersSourceUserIdFollowingTargetUserIdHandler,
  delete2UsersSourceUserIdMutingTargetUserIdHandler,
  get2WebhooksHandler,
  post2WebhooksHandler,
  post2WebhooksReplayHandler,
  put2WebhooksWebhookIdHandler,
  delete2WebhooksWebhookIdHandler,
} from '../routes'

export const _2Handler = new Hono()
  .get(
    '/2/account',
    get2AccountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/account',
    post2AccountHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/account_activity/subscriptions/count',
    get2AccountActivitySubscriptionsCountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/account_activity/webhooks/:webhook_id/subscriptions/all',
    get2AccountActivityWebhooksWebhookIdSubscriptionsAllHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/account_activity/webhooks/:webhook_id/subscriptions/all',
    post2AccountActivityWebhooksWebhookIdSubscriptionsAllHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/account_activity/webhooks/:webhook_id/subscriptions/all/list',
    get2AccountActivityWebhooksWebhookIdSubscriptionsAllListHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/account_activity/webhooks/:webhook_id/subscriptions/:user_id/all',
    delete2AccountActivityWebhooksWebhookIdSubscriptionsUserIdAllHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/2/activity/stream',
    get2ActivityStreamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/activity/subscriptions',
    get2ActivitySubscriptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/activity/subscriptions',
    post2ActivitySubscriptionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/activity/subscriptions',
    delete2ActivitySubscriptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2/activity/subscriptions/:subscription_id',
    put2ActivitySubscriptionsSubscriptionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/activity/subscriptions/:subscription_id',
    delete2ActivitySubscriptionsSubscriptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/articles/draft',
    post2ArticlesDraftHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/articles/:article_id/publish',
    post2ArticlesArticleIdPublishHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/bots',
    get2BotsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/bots',
    post2BotsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2/bots/:id',
    put2BotsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/bots/:id',
    delete2BotsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/bots/:id/token',
    post2BotsIdTokenHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/bots/:id/token',
    delete2BotsIdTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/broadcasts',
    get2BroadcastsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/broadcasts',
    post2BroadcastsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/broadcasts/categories',
    get2BroadcastsCategoriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/broadcasts/chat/moderators',
    get2BroadcastsChatModeratorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/broadcasts/chat/moderators',
    post2BroadcastsChatModeratorsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/broadcasts/chat/moderators/:user_id',
    delete2BroadcastsChatModeratorsUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/broadcasts/chat/mutes',
    get2BroadcastsChatMutesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/broadcasts/chat/mutes',
    post2BroadcastsChatMutesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/broadcasts/chat/mutes/:user_id',
    delete2BroadcastsChatMutesUserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/broadcasts/scheduled',
    get2BroadcastsScheduledHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/broadcasts/scheduled',
    post2BroadcastsScheduledHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/broadcasts/scheduled/:id',
    get2BroadcastsScheduledIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2/broadcasts/scheduled/:id',
    put2BroadcastsScheduledIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/broadcasts/scheduled/:id',
    delete2BroadcastsScheduledIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/broadcasts/scheduled/:id/live',
    post2BroadcastsScheduledIdLiveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/broadcasts/:id',
    get2BroadcastsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2/broadcasts/:id',
    put2BroadcastsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/broadcasts/:id',
    delete2BroadcastsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/broadcasts/:id/chat',
    get2BroadcastsIdChatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/broadcasts/:id/chat',
    post2BroadcastsIdChatHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/broadcasts/:id/chat/mutes',
    post2BroadcastsIdChatMutesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/broadcasts/:id/chat/mutes/:user_id',
    delete2BroadcastsIdChatMutesUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/broadcasts/:id/chat/:message_id',
    delete2BroadcastsIdChatMessageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2/broadcasts/:id/state',
    put2BroadcastsIdStateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/calls',
    post2CallsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/calls/scheduled',
    get2CallsScheduledHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/calls/scheduled',
    post2CallsScheduledHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/calls/scheduled/:id',
    get2CallsScheduledIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2/calls/scheduled/:id',
    put2CallsScheduledIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/calls/scheduled/:id',
    delete2CallsScheduledIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/calls/scheduled/:id/rsvp',
    post2CallsScheduledIdRsvpHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/calls/:id',
    get2CallsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/calls/:id/join',
    post2CallsIdJoinHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/calls/:id/leave',
    post2CallsIdLeaveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/chat/conversations',
    get2ChatConversationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/chat/conversations/group',
    post2ChatConversationsGroupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/chat/conversations/group/initialize',
    post2ChatConversationsGroupInitializeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/chat/conversations/:id',
    get2ChatConversationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2/chat/conversations/:id',
    put2ChatConversationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/chat/conversations/:id',
    delete2ChatConversationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/chat/conversations/:id/admin_requests',
    get2ChatConversationsIdAdminRequestsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/chat/conversations/:id/admin_requests',
    post2ChatConversationsIdAdminRequestsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/chat/conversations/:id/admin_requests/:user_id/approve',
    post2ChatConversationsIdAdminRequestsUserIdApproveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/chat/conversations/:id/admin_requests/:user_id/reject',
    post2ChatConversationsIdAdminRequestsUserIdRejectHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2/chat/conversations/:id/admin_settings',
    put2ChatConversationsIdAdminSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/chat/conversations/:id/admins',
    post2ChatConversationsIdAdminsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/chat/conversations/:id/admins/remove',
    post2ChatConversationsIdAdminsRemoveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/chat/conversations/:id/archive',
    post2ChatConversationsIdArchiveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/chat/conversations/:id/archive',
    delete2ChatConversationsIdArchiveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/chat/conversations/:id/delete',
    post2ChatConversationsIdDeleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/chat/conversations/:id/events',
    get2ChatConversationsIdEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/chat/conversations/:id/invite',
    post2ChatConversationsIdInviteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/chat/conversations/:id/invite/disable',
    post2ChatConversationsIdInviteDisableHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/chat/conversations/:id/invites/:token',
    get2ChatConversationsIdInvitesTokenHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/chat/conversations/:id/join_requests',
    post2ChatConversationsIdJoinRequestsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/chat/conversations/:id/join_requests/reject',
    post2ChatConversationsIdJoinRequestsRejectHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/chat/conversations/:id/keys',
    post2ChatConversationsIdKeysHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/chat/conversations/:id/members',
    post2ChatConversationsIdMembersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/chat/conversations/:id/members/remove',
    post2ChatConversationsIdMembersRemoveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2/chat/conversations/:id/message_ttl',
    put2ChatConversationsIdMessageTtlHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/chat/conversations/:id/message_ttl/remove',
    post2ChatConversationsIdMessageTtlRemoveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/chat/conversations/:id/messages',
    post2ChatConversationsIdMessagesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/chat/conversations/:id/messages/delete',
    post2ChatConversationsIdMessagesDeleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/chat/conversations/:id/mute',
    post2ChatConversationsIdMuteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/chat/conversations/:id/pinned_messages',
    get2ChatConversationsIdPinnedMessagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/chat/conversations/:id/read',
    post2ChatConversationsIdReadHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2/chat/conversations/:id/screen_capture',
    put2ChatConversationsIdScreenCaptureHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/chat/conversations/:id/typing',
    post2ChatConversationsIdTypingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/chat/conversations/:id/unarchive',
    post2ChatConversationsIdUnarchiveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/chat/conversations/:id/unmute',
    post2ChatConversationsIdUnmuteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/chat/conversations/:id/unread',
    post2ChatConversationsIdUnreadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/chat/media/upload/initialize',
    post2ChatMediaUploadInitializeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/chat/media/upload/:id/append',
    post2ChatMediaUploadIdAppendHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/chat/media/upload/:id/finalize',
    post2ChatMediaUploadIdFinalizeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/chat/media/:id/:media_hash_key',
    get2ChatMediaIdMediaHashKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/chat/message_requests',
    get2ChatMessageRequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/chat/message_requests/:id',
    get2ChatMessageRequestsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/chat/message_requests/:id/accept',
    post2ChatMessageRequestsIdAcceptHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/chat/settings',
    get2ChatSettingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2/chat/settings',
    put2ChatSettingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/communities/search',
    get2CommunitiesSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/communities/:id',
    get2CommunitiesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/compliance/jobs',
    get2ComplianceJobsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/compliance/jobs',
    post2ComplianceJobsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/compliance/jobs/:id',
    get2ComplianceJobsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/compliance/jobs/:id',
    delete2ComplianceJobsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/compliance/jobs/:id/download',
    get2ComplianceJobsIdDownloadHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2/compliance/jobs/:id/upload',
    put2ComplianceJobsIdUploadHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/connections',
    get2ConnectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/connections',
    delete2ConnectionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/connections/all',
    delete2ConnectionsAllHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/connections/:endpoint_id',
    delete2ConnectionsEndpointIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/dm_conversations',
    post2DmConversationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/dm_conversations/media/:dm_id/:media_id/:resource_id',
    get2DmConversationsMediaDmIdMediaIdResourceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/dm_conversations/with/:participant_id/dm_events',
    get2DmConversationsWithParticipantIdDmEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/dm_conversations/with/:participant_id/messages',
    post2DmConversationsWithParticipantIdMessagesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/dm_conversations/:dm_conversation_id/messages',
    post2DmConversationsDmConversationIdMessagesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/dm_conversations/:id/dm_events',
    get2DmConversationsIdDmEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/dm_events',
    get2DmEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/dm_events/:event_id',
    get2DmEventsEventIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/dm_events/:event_id',
    delete2DmEventsEventIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/likes/compliance/stream',
    get2LikesComplianceStreamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/likes/firehose/stream',
    get2LikesFirehoseStreamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/likes/sample10/stream',
    get2LikesSample10StreamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/lists',
    post2ListsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/lists/:id',
    get2ListsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2/lists/:id',
    put2ListsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/lists/:id',
    delete2ListsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/lists/:id/followers',
    get2ListsIdFollowersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/lists/:id/members',
    get2ListsIdMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/lists/:id/members',
    post2ListsIdMembersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/lists/:id/members/:user_id',
    delete2ListsIdMembersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/lists/:id/tweets',
    get2ListsIdTweetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/media',
    get2MediaHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/media/amplify/posts',
    post2MediaAmplifyPostsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/media/amplify/programs',
    get2MediaAmplifyProgramsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/media/amplify/programs/:program_id',
    get2MediaAmplifyProgramsProgramIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/media/amplify/programs/:program_id/posts',
    get2MediaAmplifyProgramsProgramIdPostsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/media/analytics',
    get2MediaAnalyticsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/media/library',
    post2MediaLibraryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/media/library/categories',
    get2MediaLibraryCategoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2/media/library/:media_key',
    put2MediaLibraryMediaKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/media/library/:media_key',
    delete2MediaLibraryMediaKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/media/metadata',
    post2MediaMetadataHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/media/subtitles',
    post2MediaSubtitlesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/media/subtitles',
    delete2MediaSubtitlesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/media/upload',
    get2MediaUploadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/media/upload',
    post2MediaUploadHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/media/upload/initialize',
    post2MediaUploadInitializeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/media/upload/:id/append',
    post2MediaUploadIdAppendHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/media/upload/:id/finalize',
    post2MediaUploadIdFinalizeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/media/:media_key',
    get2MediaMediaKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/news/search',
    get2NewsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/news/:id',
    get2NewsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/notes',
    post2NotesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/notes/evaluate',
    post2NotesEvaluateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/notes/search/notes_written',
    get2NotesSearchNotesWrittenHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/notes/search/posts_eligible_for_notes',
    get2NotesSearchPostsEligibleForNotesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/notes/:id',
    delete2NotesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/openapi.json',
    get2OpenapiJsonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/posts/drafts',
    get2PostsDraftsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/posts/drafts',
    post2PostsDraftsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/posts/drafts/:id',
    delete2PostsDraftsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/region',
    get2RegionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/sources',
    get2SourcesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/sources',
    post2SourcesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/sources/:id',
    get2SourcesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2/sources/:id',
    put2SourcesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/sources/:id',
    delete2SourcesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/sources/:id/stream_key',
    get2SourcesIdStreamKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/spaces',
    get2SpacesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/spaces/by/creator_ids',
    get2SpacesByCreatorIdsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/spaces/search',
    get2SpacesSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/spaces/:id',
    get2SpacesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/spaces/:id/buyers',
    get2SpacesIdBuyersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/spaces/:id/tweets',
    get2SpacesIdTweetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/trends/by/woeid/:woeid',
    get2TrendsByWoeidWoeidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/trends/locations',
    get2TrendsLocationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets',
    get2TweetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/tweets',
    post2TweetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/analytics',
    get2TweetsAnalyticsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/compliance/stream',
    get2TweetsComplianceStreamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/counts/all',
    get2TweetsCountsAllHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/counts/recent',
    get2TweetsCountsRecentHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/firehose/stream',
    get2TweetsFirehoseStreamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/firehose/stream/lang/en',
    get2TweetsFirehoseStreamLangEnHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/firehose/stream/lang/ja',
    get2TweetsFirehoseStreamLangJaHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/firehose/stream/lang/ko',
    get2TweetsFirehoseStreamLangKoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/firehose/stream/lang/pt',
    get2TweetsFirehoseStreamLangPtHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/label/stream',
    get2TweetsLabelStreamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/sample/stream',
    get2TweetsSampleStreamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/sample10/stream',
    get2TweetsSample10StreamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/search/all',
    get2TweetsSearchAllHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/search/recent',
    get2TweetsSearchRecentHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/search/stream',
    get2TweetsSearchStreamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/search/stream/rules',
    get2TweetsSearchStreamRulesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/tweets/search/stream/rules',
    post2TweetsSearchStreamRulesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/search/stream/rules/counts',
    get2TweetsSearchStreamRulesCountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/search/webhooks',
    get2TweetsSearchWebhooksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/tweets/search/webhooks/:webhook_id',
    post2TweetsSearchWebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/tweets/search/webhooks/:webhook_id',
    delete2TweetsSearchWebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/:id',
    get2TweetsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/tweets/:id',
    delete2TweetsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/:id/liking_users',
    get2TweetsIdLikingUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/:id/quote_tweets',
    get2TweetsIdQuoteTweetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/:id/retweeted_by',
    get2TweetsIdRetweetedByHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/tweets/:id/retweets',
    get2TweetsIdRetweetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2/tweets/:tweet_id/hidden',
    put2TweetsTweetIdHiddenHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/usage/credits',
    get2UsageCreditsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/usage/tweets',
    get2UsageTweetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users',
    get2UsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/by',
    get2UsersByHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/by/username/:username',
    get2UsersByUsernameUsernameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/compliance/stream',
    get2UsersComplianceStreamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/me',
    get2UsersMeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/me/followers',
    get2UsersMeFollowersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/me/following',
    get2UsersMeFollowingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/personalized_trends',
    get2UsersPersonalizedTrendsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/public_keys',
    get2UsersPublicKeysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/reposts_of_me',
    get2UsersRepostsOfMeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/search',
    get2UsersSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id',
    get2UsersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id/affiliates',
    get2UsersIdAffiliatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id/blocking',
    get2UsersIdBlockingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/users/:id/blocking',
    post2UsersIdBlockingHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id/bookmarks',
    get2UsersIdBookmarksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/users/:id/bookmarks',
    post2UsersIdBookmarksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id/bookmarks/folders',
    get2UsersIdBookmarksFoldersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/users/:id/bookmarks/folders',
    post2UsersIdBookmarksFoldersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id/bookmarks/folders/:folder_id',
    get2UsersIdBookmarksFoldersFolderIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/users/:id/bookmarks/:tweet_id',
    delete2UsersIdBookmarksTweetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id/broadcasts',
    get2UsersIdBroadcastsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/users/:id/broadcasts',
    post2UsersIdBroadcastsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id/broadcasts/:broadcast_id',
    get2UsersIdBroadcastsBroadcastIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/users/:id/broadcasts/:broadcast_id',
    delete2UsersIdBroadcastsBroadcastIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2/users/:id/broadcasts/:broadcast_id/state',
    put2UsersIdBroadcastsBroadcastIdStateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/users/:id/dm/block',
    post2UsersIdDmBlockHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/users/:id/dm/unblock',
    post2UsersIdDmUnblockHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id/followed_lists',
    get2UsersIdFollowedListsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/users/:id/followed_lists',
    post2UsersIdFollowedListsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/users/:id/followed_lists/:list_id',
    delete2UsersIdFollowedListsListIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id/followers',
    get2UsersIdFollowersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id/following',
    get2UsersIdFollowingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/users/:id/following',
    post2UsersIdFollowingHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id/liked_tweets',
    get2UsersIdLikedTweetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/users/:id/likes',
    post2UsersIdLikesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/users/:id/likes/:tweet_id',
    delete2UsersIdLikesTweetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id/list_memberships',
    get2UsersIdListMembershipsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id/mentions',
    get2UsersIdMentionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id/muting',
    get2UsersIdMutingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/users/:id/muting',
    post2UsersIdMutingHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id/owned_lists',
    get2UsersIdOwnedListsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id/pinned_lists',
    get2UsersIdPinnedListsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/users/:id/pinned_lists',
    post2UsersIdPinnedListsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/users/:id/pinned_lists/:list_id',
    delete2UsersIdPinnedListsListIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id/public_keys',
    get2UsersIdPublicKeysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/users/:id/public_keys',
    post2UsersIdPublicKeysHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/users/:id/retweets',
    post2UsersIdRetweetsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/users/:id/retweets/:source_tweet_id',
    delete2UsersIdRetweetsSourceTweetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id/sources',
    get2UsersIdSourcesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/users/:id/sources',
    post2UsersIdSourcesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id/sources/:source_id',
    get2UsersIdSourcesSourceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2/users/:id/sources/:source_id',
    put2UsersIdSourcesSourceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/users/:id/sources/:source_id',
    delete2UsersIdSourcesSourceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id/timelines/reverse_chronological',
    get2UsersIdTimelinesReverseChronologicalHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/users/:id/tweets',
    get2UsersIdTweetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/users/:source_user_id/blocking/:target_user_id',
    delete2UsersSourceUserIdBlockingTargetUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/users/:source_user_id/following/:target_user_id',
    delete2UsersSourceUserIdFollowingTargetUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/users/:source_user_id/muting/:target_user_id',
    delete2UsersSourceUserIdMutingTargetUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2/webhooks',
    get2WebhooksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/webhooks',
    post2WebhooksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2/webhooks/replay',
    post2WebhooksReplayHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/2/webhooks/:webhook_id',
    put2WebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2/webhooks/:webhook_id',
    delete2WebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
