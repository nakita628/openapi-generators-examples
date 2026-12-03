import { Hono } from 'hono'
import {
  getApiOembedHandler,
  getApiProofsHandler,
  postApiV1AccountsHandler,
  getApiV1AccountsRelationshipsHandler,
  getApiV1AccountsSearchHandler,
  patchApiV1AccountsUpdateCredentialsHandler,
  getApiV1AccountsVerifyCredentialsHandler,
  getApiV1AccountsIdHandler,
  postApiV1AccountsIdBlockHandler,
  getApiV1AccountsIdFeaturedTagsHandler,
  postApiV1AccountsIdFollowHandler,
  getApiV1AccountsIdFollowersHandler,
  getApiV1AccountsIdFollowingHandler,
  getApiV1AccountsIdIdentityProofsHandler,
  getApiV1AccountsIdListsHandler,
  postApiV1AccountsIdMuteHandler,
  postApiV1AccountsIdNoteHandler,
  postApiV1AccountsIdPinHandler,
  getApiV1AccountsIdStatusesHandler,
  postApiV1AccountsIdUnblockHandler,
  postApiV1AccountsIdUnfollowHandler,
  postApiV1AccountsIdUnmuteHandler,
  postApiV1AccountsIdUnpinHandler,
  getApiV1AdminAccountsHandler,
  getApiV1AdminAccountsIdHandler,
  postApiV1AdminAccountsIdActionHandler,
  postApiV1AdminAccountsIdApproveHandler,
  postApiV1AdminAccountsIdEnableHandler,
  postApiV1AdminAccountsIdRejectHandler,
  postApiV1AdminAccountsIdUnsilenceHandler,
  postApiV1AdminAccountsIdUnsuspendHandler,
  getApiV1AdminReportsHandler,
  getApiV1AdminReportsIdHandler,
  postApiV1AdminReportsIdAssignToSelfHandler,
  postApiV1AdminReportsIdReopenHandler,
  postApiV1AdminReportsIdResolveHandler,
  postApiV1AdminReportsIdUnassignHandler,
  getApiV1AnnouncementsHandler,
  postApiV1AnnouncementsIdDismissHandler,
  putApiV1AnnouncementsIdReactionsNameHandler,
  deleteApiV1AnnouncementsIdReactionsNameHandler,
  postApiV1AppsHandler,
  getApiV1AppsVerifyCredentialsHandler,
  getApiV1BlocksHandler,
  getApiV1BookmarksHandler,
  getApiV1ConversationsHandler,
  deleteApiV1ConversationsIdHandler,
  postApiV1ConversationsIdReadHandler,
  getApiV1CustomEmojisHandler,
  getApiV1DirectoryHandler,
  getApiV1DomainBlocksHandler,
  postApiV1DomainBlocksHandler,
  deleteApiV1DomainBlocksHandler,
  getApiV1EndorsementsHandler,
  getApiV1FavouritesHandler,
  getApiV1FeaturedTagsHandler,
  postApiV1FeaturedTagsHandler,
  getApiV1FeaturedTagsSuggestionsHandler,
  deleteApiV1FeaturedTagsIdHandler,
  getApiV1FiltersHandler,
  postApiV1FiltersHandler,
  getApiV1FiltersIdHandler,
  putApiV1FiltersIdHandler,
  deleteApiV1FiltersIdHandler,
  getApiV1FollowRequestsHandler,
  postApiV1FollowRequestsIdAuthorizeHandler,
  postApiV1FollowRequestsIdRejectHandler,
  getApiV1InstanceHandler,
  getApiV1InstanceActivityHandler,
  getApiV1InstancePeersHandler,
  getApiV1ListsHandler,
  putApiV1ListsHandler,
  postApiV1ListsHandler,
  deleteApiV1ListsHandler,
  getApiV1ListsIdHandler,
  getApiV1ListsIdAccountsHandler,
  postApiV1ListsIdAccountsHandler,
  deleteApiV1ListsIdAccountsHandler,
  getApiV1MarkersHandler,
  postApiV1MarkersHandler,
  postApiV1MediaHandler,
  getApiV1MediaIdHandler,
  postApiV1MediaIdHandler,
  getApiV1MutesHandler,
  getApiV1NotificationsHandler,
  postApiV1NotificationsClearHandler,
  getApiV1NotificationsIdHandler,
  postApiV1NotificationsIdDismissHandler,
  getApiV1PollsIdHandler,
  postApiV1PollsIdHandler,
  getApiV1PreferencesHandler,
  getApiV1PushSubscriptionHandler,
  putApiV1PushSubscriptionHandler,
  postApiV1PushSubscriptionHandler,
  deleteApiV1PushSubscriptionHandler,
  postApiV1ReportsHandler,
  getApiV1ScheduledStatusesHandler,
  getApiV1ScheduledStatusesIdHandler,
  putApiV1ScheduledStatusesIdHandler,
  deleteApiV1ScheduledStatusesIdHandler,
  postApiV1StatusesHandler,
  getApiV1StatusesIdHandler,
  deleteApiV1StatusesIdHandler,
  postApiV1StatusesIdBookmarkHandler,
  getApiV1StatusesIdContextHandler,
  postApiV1StatusesIdFavouriteHandler,
  getApiV1StatusesIdFavouritedByHandler,
  postApiV1StatusesIdMuteHandler,
  postApiV1StatusesIdPinHandler,
  postApiV1StatusesIdReblogHandler,
  getApiV1StatusesIdRebloggedByHandler,
  postApiV1StatusesIdUnbookmarkHandler,
  postApiV1StatusesIdUnfavouriteHandler,
  postApiV1StatusesIdUnmuteHandler,
  postApiV1StatusesIdUnpinHandler,
  postApiV1StatusesIdUnreblogHandler,
  getApiV1SuggestionsHandler,
  deleteApiV1SuggestionsIdHandler,
  getApiV1TimelinesHomeHandler,
  getApiV1TimelinesListListIdHandler,
  getApiV1TimelinesPublicHandler,
  getApiV1TimelinesTagHashtagHandler,
  getApiV1TrendsHandler,
  getApiV2SearchHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/oembed',
    getApiOembedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/proofs',
    getApiProofsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts',
    postApiV1AccountsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/relationships',
    getApiV1AccountsRelationshipsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/search',
    getApiV1AccountsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/accounts/update_credentials',
    patchApiV1AccountsUpdateCredentialsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/verify_credentials',
    getApiV1AccountsVerifyCredentialsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:id',
    getApiV1AccountsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:id/block',
    postApiV1AccountsIdBlockHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:id/featured_tags',
    getApiV1AccountsIdFeaturedTagsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:id/follow',
    postApiV1AccountsIdFollowHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:id/followers',
    getApiV1AccountsIdFollowersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:id/following',
    getApiV1AccountsIdFollowingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:id/identity_proofs',
    getApiV1AccountsIdIdentityProofsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:id/lists',
    getApiV1AccountsIdListsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:id/mute',
    postApiV1AccountsIdMuteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:id/note',
    postApiV1AccountsIdNoteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:id/pin',
    postApiV1AccountsIdPinHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:id/statuses',
    getApiV1AccountsIdStatusesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:id/unblock',
    postApiV1AccountsIdUnblockHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:id/unfollow',
    postApiV1AccountsIdUnfollowHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:id/unmute',
    postApiV1AccountsIdUnmuteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/accounts/:id/unpin',
    postApiV1AccountsIdUnpinHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/admin/accounts',
    getApiV1AdminAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/admin/accounts/:id',
    getApiV1AdminAccountsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/admin/accounts/:id/action',
    postApiV1AdminAccountsIdActionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/admin/accounts/:id/approve',
    postApiV1AdminAccountsIdApproveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/admin/accounts/:id/enable',
    postApiV1AdminAccountsIdEnableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/admin/accounts/:id/reject',
    postApiV1AdminAccountsIdRejectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/admin/accounts/:id/unsilence',
    postApiV1AdminAccountsIdUnsilenceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/admin/accounts/:id/unsuspend',
    postApiV1AdminAccountsIdUnsuspendHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/admin/reports',
    getApiV1AdminReportsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/admin/reports/:id',
    getApiV1AdminReportsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/admin/reports/:id/assign_to_self',
    postApiV1AdminReportsIdAssignToSelfHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/admin/reports/:id/reopen',
    postApiV1AdminReportsIdReopenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/admin/reports/:id/resolve',
    postApiV1AdminReportsIdResolveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/admin/reports/:id/unassign',
    postApiV1AdminReportsIdUnassignHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/announcements',
    getApiV1AnnouncementsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/announcements/:id/dismiss',
    postApiV1AnnouncementsIdDismissHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/announcements/:id/reactions/:name',
    putApiV1AnnouncementsIdReactionsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/announcements/:id/reactions/:name',
    deleteApiV1AnnouncementsIdReactionsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/apps',
    postApiV1AppsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/apps/verify_credentials',
    getApiV1AppsVerifyCredentialsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/blocks',
    getApiV1BlocksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/bookmarks',
    getApiV1BookmarksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/conversations',
    getApiV1ConversationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/conversations/:id',
    deleteApiV1ConversationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/conversations/:id/read',
    postApiV1ConversationsIdReadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/custom_emojis',
    getApiV1CustomEmojisHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/directory',
    getApiV1DirectoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/domain_blocks',
    getApiV1DomainBlocksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/domain_blocks',
    postApiV1DomainBlocksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/domain_blocks',
    deleteApiV1DomainBlocksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/endorsements',
    getApiV1EndorsementsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/favourites',
    getApiV1FavouritesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/featured_tags',
    getApiV1FeaturedTagsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/featured_tags',
    postApiV1FeaturedTagsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/featured_tags/suggestions',
    getApiV1FeaturedTagsSuggestionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/featured_tags/:id',
    deleteApiV1FeaturedTagsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/filters',
    getApiV1FiltersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/filters',
    postApiV1FiltersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/filters/:id',
    getApiV1FiltersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/filters/:id',
    putApiV1FiltersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/filters/:id',
    deleteApiV1FiltersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/follow_requests',
    getApiV1FollowRequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/follow_requests/:id/authorize',
    postApiV1FollowRequestsIdAuthorizeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/follow_requests/:id/reject',
    postApiV1FollowRequestsIdRejectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/instance',
    getApiV1InstanceHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/instance/activity',
    getApiV1InstanceActivityHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/instance/peers',
    getApiV1InstancePeersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/lists',
    getApiV1ListsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/lists',
    putApiV1ListsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/lists',
    postApiV1ListsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/lists',
    deleteApiV1ListsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/lists/:id',
    getApiV1ListsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/lists/:id/accounts',
    getApiV1ListsIdAccountsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/lists/:id/accounts',
    postApiV1ListsIdAccountsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/lists/:id/accounts',
    deleteApiV1ListsIdAccountsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/markers',
    getApiV1MarkersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/markers',
    postApiV1MarkersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/media',
    postApiV1MediaHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/media/:id',
    getApiV1MediaIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/media/:id',
    postApiV1MediaIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/mutes',
    getApiV1MutesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/notifications',
    getApiV1NotificationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/notifications/clear',
    postApiV1NotificationsClearHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/notifications/:id',
    getApiV1NotificationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/notifications/:id/dismiss',
    postApiV1NotificationsIdDismissHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/polls/:id',
    getApiV1PollsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/polls/:id',
    postApiV1PollsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/preferences',
    getApiV1PreferencesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/push/subscription',
    getApiV1PushSubscriptionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/push/subscription',
    putApiV1PushSubscriptionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/push/subscription',
    postApiV1PushSubscriptionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/push/subscription',
    deleteApiV1PushSubscriptionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/reports',
    postApiV1ReportsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/scheduled_statuses',
    getApiV1ScheduledStatusesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/scheduled_statuses/:id',
    getApiV1ScheduledStatusesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/scheduled_statuses/:id',
    putApiV1ScheduledStatusesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/scheduled_statuses/:id',
    deleteApiV1ScheduledStatusesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/statuses',
    postApiV1StatusesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/statuses/:id',
    getApiV1StatusesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/statuses/:id',
    deleteApiV1StatusesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/statuses/:id/bookmark',
    postApiV1StatusesIdBookmarkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/statuses/:id/context',
    getApiV1StatusesIdContextHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/statuses/:id/favourite',
    postApiV1StatusesIdFavouriteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/statuses/:id/favourited_by',
    getApiV1StatusesIdFavouritedByHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/statuses/:id/mute',
    postApiV1StatusesIdMuteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/statuses/:id/pin',
    postApiV1StatusesIdPinHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/statuses/:id/reblog',
    postApiV1StatusesIdReblogHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/statuses/:id/reblogged_by',
    getApiV1StatusesIdRebloggedByHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/statuses/:id/unbookmark',
    postApiV1StatusesIdUnbookmarkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/statuses/:id/unfavourite',
    postApiV1StatusesIdUnfavouriteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/statuses/:id/unmute',
    postApiV1StatusesIdUnmuteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/statuses/:id/unpin',
    postApiV1StatusesIdUnpinHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/statuses/:id/unreblog',
    postApiV1StatusesIdUnreblogHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/suggestions',
    getApiV1SuggestionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/suggestions/:id',
    deleteApiV1SuggestionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/timelines/home',
    getApiV1TimelinesHomeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/timelines/list/:list_id',
    getApiV1TimelinesListListIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/timelines/public',
    getApiV1TimelinesPublicHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/timelines/tag/:hashtag',
    getApiV1TimelinesTagHashtagHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/trends',
    getApiV1TrendsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/search',
    getApiV2SearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
