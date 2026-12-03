import { Hono } from 'hono'
import {
  postYoutubeV3AbuseReportsHandler,
  getYoutubeV3ActivitiesHandler,
  getYoutubeV3CaptionsHandler,
  putYoutubeV3CaptionsHandler,
  postYoutubeV3CaptionsHandler,
  deleteYoutubeV3CaptionsHandler,
  getYoutubeV3CaptionsIdHandler,
  postYoutubeV3ChannelBannersInsertHandler,
  getYoutubeV3ChannelSectionsHandler,
  putYoutubeV3ChannelSectionsHandler,
  postYoutubeV3ChannelSectionsHandler,
  deleteYoutubeV3ChannelSectionsHandler,
  getYoutubeV3ChannelsHandler,
  putYoutubeV3ChannelsHandler,
  getYoutubeV3CommentThreadsHandler,
  putYoutubeV3CommentThreadsHandler,
  postYoutubeV3CommentThreadsHandler,
  getYoutubeV3CommentsHandler,
  putYoutubeV3CommentsHandler,
  postYoutubeV3CommentsHandler,
  deleteYoutubeV3CommentsHandler,
  postYoutubeV3CommentsMarkAsSpamHandler,
  postYoutubeV3CommentsSetModerationStatusHandler,
  getYoutubeV3I18nLanguagesHandler,
  getYoutubeV3I18nRegionsHandler,
  getYoutubeV3LiveBroadcastsHandler,
  putYoutubeV3LiveBroadcastsHandler,
  postYoutubeV3LiveBroadcastsHandler,
  deleteYoutubeV3LiveBroadcastsHandler,
  postYoutubeV3LiveBroadcastsBindHandler,
  postYoutubeV3LiveBroadcastsCuepointHandler,
  postYoutubeV3LiveBroadcastsTransitionHandler,
  postYoutubeV3LiveChatBansHandler,
  deleteYoutubeV3LiveChatBansHandler,
  getYoutubeV3LiveChatMessagesHandler,
  postYoutubeV3LiveChatMessagesHandler,
  deleteYoutubeV3LiveChatMessagesHandler,
  getYoutubeV3LiveChatModeratorsHandler,
  postYoutubeV3LiveChatModeratorsHandler,
  deleteYoutubeV3LiveChatModeratorsHandler,
  getYoutubeV3LiveStreamsHandler,
  putYoutubeV3LiveStreamsHandler,
  postYoutubeV3LiveStreamsHandler,
  deleteYoutubeV3LiveStreamsHandler,
  getYoutubeV3MembersHandler,
  getYoutubeV3MembershipsLevelsHandler,
  getYoutubeV3PlaylistImagesHandler,
  putYoutubeV3PlaylistImagesHandler,
  postYoutubeV3PlaylistImagesHandler,
  deleteYoutubeV3PlaylistImagesHandler,
  getYoutubeV3PlaylistItemsHandler,
  putYoutubeV3PlaylistItemsHandler,
  postYoutubeV3PlaylistItemsHandler,
  deleteYoutubeV3PlaylistItemsHandler,
  getYoutubeV3PlaylistsHandler,
  putYoutubeV3PlaylistsHandler,
  postYoutubeV3PlaylistsHandler,
  deleteYoutubeV3PlaylistsHandler,
  getYoutubeV3SearchHandler,
  getYoutubeV3SubscriptionsHandler,
  postYoutubeV3SubscriptionsHandler,
  deleteYoutubeV3SubscriptionsHandler,
  getYoutubeV3SuperChatEventsHandler,
  postYoutubeV3TestsHandler,
  getYoutubeV3ThirdPartyLinksHandler,
  putYoutubeV3ThirdPartyLinksHandler,
  postYoutubeV3ThirdPartyLinksHandler,
  deleteYoutubeV3ThirdPartyLinksHandler,
  postYoutubeV3ThumbnailsSetHandler,
  getYoutubeV3VideoAbuseReportReasonsHandler,
  getYoutubeV3VideoCategoriesHandler,
  getYoutubeV3VideosHandler,
  putYoutubeV3VideosHandler,
  postYoutubeV3VideosHandler,
  deleteYoutubeV3VideosHandler,
  getYoutubeV3VideosGetRatingHandler,
  postYoutubeV3VideosRateHandler,
  postYoutubeV3VideosReportAbuseHandler,
  postYoutubeV3WatermarksSetHandler,
  postYoutubeV3WatermarksUnsetHandler,
} from '../routes'

export const youtubeHandler = new Hono()
  .post(
    '/youtube/v3/abuseReports',
    postYoutubeV3AbuseReportsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/youtube/v3/activities',
    getYoutubeV3ActivitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/youtube/v3/captions',
    getYoutubeV3CaptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/youtube/v3/captions',
    putYoutubeV3CaptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/youtube/v3/captions',
    postYoutubeV3CaptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/youtube/v3/captions',
    deleteYoutubeV3CaptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/youtube/v3/captions/:id',
    getYoutubeV3CaptionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/youtube/v3/channelBanners/insert',
    postYoutubeV3ChannelBannersInsertHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/youtube/v3/channelSections',
    getYoutubeV3ChannelSectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/youtube/v3/channelSections',
    putYoutubeV3ChannelSectionsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/youtube/v3/channelSections',
    postYoutubeV3ChannelSectionsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/youtube/v3/channelSections',
    deleteYoutubeV3ChannelSectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/youtube/v3/channels',
    getYoutubeV3ChannelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/youtube/v3/channels',
    putYoutubeV3ChannelsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/youtube/v3/commentThreads',
    getYoutubeV3CommentThreadsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/youtube/v3/commentThreads',
    putYoutubeV3CommentThreadsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/youtube/v3/commentThreads',
    postYoutubeV3CommentThreadsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/youtube/v3/comments',
    getYoutubeV3CommentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/youtube/v3/comments',
    putYoutubeV3CommentsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/youtube/v3/comments',
    postYoutubeV3CommentsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/youtube/v3/comments',
    deleteYoutubeV3CommentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/youtube/v3/comments/markAsSpam',
    postYoutubeV3CommentsMarkAsSpamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/youtube/v3/comments/setModerationStatus',
    postYoutubeV3CommentsSetModerationStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/youtube/v3/i18nLanguages',
    getYoutubeV3I18nLanguagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/youtube/v3/i18nRegions',
    getYoutubeV3I18nRegionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/youtube/v3/liveBroadcasts',
    getYoutubeV3LiveBroadcastsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/youtube/v3/liveBroadcasts',
    putYoutubeV3LiveBroadcastsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/youtube/v3/liveBroadcasts',
    postYoutubeV3LiveBroadcastsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/youtube/v3/liveBroadcasts',
    deleteYoutubeV3LiveBroadcastsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/youtube/v3/liveBroadcasts/bind',
    postYoutubeV3LiveBroadcastsBindHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/youtube/v3/liveBroadcasts/cuepoint',
    postYoutubeV3LiveBroadcastsCuepointHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/youtube/v3/liveBroadcasts/transition',
    postYoutubeV3LiveBroadcastsTransitionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/youtube/v3/liveChat/bans',
    postYoutubeV3LiveChatBansHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/youtube/v3/liveChat/bans',
    deleteYoutubeV3LiveChatBansHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/youtube/v3/liveChat/messages',
    getYoutubeV3LiveChatMessagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/youtube/v3/liveChat/messages',
    postYoutubeV3LiveChatMessagesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/youtube/v3/liveChat/messages',
    deleteYoutubeV3LiveChatMessagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/youtube/v3/liveChat/moderators',
    getYoutubeV3LiveChatModeratorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/youtube/v3/liveChat/moderators',
    postYoutubeV3LiveChatModeratorsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/youtube/v3/liveChat/moderators',
    deleteYoutubeV3LiveChatModeratorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/youtube/v3/liveStreams',
    getYoutubeV3LiveStreamsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/youtube/v3/liveStreams',
    putYoutubeV3LiveStreamsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/youtube/v3/liveStreams',
    postYoutubeV3LiveStreamsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/youtube/v3/liveStreams',
    deleteYoutubeV3LiveStreamsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/youtube/v3/members',
    getYoutubeV3MembersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/youtube/v3/membershipsLevels',
    getYoutubeV3MembershipsLevelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/youtube/v3/playlistImages',
    getYoutubeV3PlaylistImagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/youtube/v3/playlistImages',
    putYoutubeV3PlaylistImagesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/youtube/v3/playlistImages',
    postYoutubeV3PlaylistImagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/youtube/v3/playlistImages',
    deleteYoutubeV3PlaylistImagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/youtube/v3/playlistItems',
    getYoutubeV3PlaylistItemsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/youtube/v3/playlistItems',
    putYoutubeV3PlaylistItemsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/youtube/v3/playlistItems',
    postYoutubeV3PlaylistItemsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/youtube/v3/playlistItems',
    deleteYoutubeV3PlaylistItemsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/youtube/v3/playlists',
    getYoutubeV3PlaylistsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/youtube/v3/playlists',
    putYoutubeV3PlaylistsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/youtube/v3/playlists',
    postYoutubeV3PlaylistsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/youtube/v3/playlists',
    deleteYoutubeV3PlaylistsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/youtube/v3/search',
    getYoutubeV3SearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/youtube/v3/subscriptions',
    getYoutubeV3SubscriptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/youtube/v3/subscriptions',
    postYoutubeV3SubscriptionsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/youtube/v3/subscriptions',
    deleteYoutubeV3SubscriptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/youtube/v3/superChatEvents',
    getYoutubeV3SuperChatEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/youtube/v3/tests',
    postYoutubeV3TestsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/youtube/v3/thirdPartyLinks',
    getYoutubeV3ThirdPartyLinksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/youtube/v3/thirdPartyLinks',
    putYoutubeV3ThirdPartyLinksHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/youtube/v3/thirdPartyLinks',
    postYoutubeV3ThirdPartyLinksHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/youtube/v3/thirdPartyLinks',
    deleteYoutubeV3ThirdPartyLinksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/youtube/v3/thumbnails/set',
    postYoutubeV3ThumbnailsSetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/youtube/v3/videoAbuseReportReasons',
    getYoutubeV3VideoAbuseReportReasonsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/youtube/v3/videoCategories',
    getYoutubeV3VideoCategoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/youtube/v3/videos',
    getYoutubeV3VideosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/youtube/v3/videos',
    putYoutubeV3VideosHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/youtube/v3/videos',
    postYoutubeV3VideosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/youtube/v3/videos',
    deleteYoutubeV3VideosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/youtube/v3/videos/getRating',
    getYoutubeV3VideosGetRatingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/youtube/v3/videos/rate',
    postYoutubeV3VideosRateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/youtube/v3/videos/reportAbuse',
    postYoutubeV3VideosReportAbuseHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/youtube/v3/watermarks/set',
    postYoutubeV3WatermarksSetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/youtube/v3/watermarks/unset',
    postYoutubeV3WatermarksUnsetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
