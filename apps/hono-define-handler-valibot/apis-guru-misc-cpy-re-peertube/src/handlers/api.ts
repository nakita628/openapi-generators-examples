import { Hono } from 'hono'
import {
  getApiV1AbusesHandler,
  postApiV1AbusesHandler,
  putApiV1AbusesAbuseIdHandler,
  deleteApiV1AbusesAbuseIdHandler,
  getApiV1AbusesAbuseIdMessagesHandler,
  postApiV1AbusesAbuseIdMessagesHandler,
  deleteApiV1AbusesAbuseIdMessagesAbuseMessageIdHandler,
  getApiV1AccountsHandler,
  getApiV1AccountsNameHandler,
  getApiV1AccountsNameFollowersHandler,
  getApiV1AccountsNameRatingsHandler,
  getApiV1AccountsNameVideoChannelSyncsHandler,
  getApiV1AccountsNameVideoChannelsHandler,
  getApiV1AccountsNameVideoPlaylistsHandler,
  getApiV1AccountsNameVideosHandler,
  getApiV1BlocklistStatusHandler,
  getApiV1ConfigHandler,
  getApiV1ConfigAboutHandler,
  getApiV1ConfigCustomHandler,
  putApiV1ConfigCustomHandler,
  deleteApiV1ConfigCustomHandler,
  getApiV1CustomPagesHomepageInstanceHandler,
  putApiV1CustomPagesHomepageInstanceHandler,
  postApiV1JobsPauseHandler,
  postApiV1JobsResumeHandler,
  getApiV1JobsStateHandler,
  postApiV1MetricsPlaybackHandler,
  getApiV1OauthClientsLocalHandler,
  getApiV1PluginsHandler,
  getApiV1PluginsAvailableHandler,
  postApiV1PluginsInstallHandler,
  postApiV1PluginsUninstallHandler,
  postApiV1PluginsUpdateHandler,
  getApiV1PluginsNpmNameHandler,
  getApiV1PluginsNpmNamePublicSettingsHandler,
  getApiV1PluginsNpmNameRegisteredSettingsHandler,
  putApiV1PluginsNpmNameSettingsHandler,
  getApiV1SearchVideoChannelsHandler,
  getApiV1SearchVideoPlaylistsHandler,
  getApiV1SearchVideosHandler,
  getApiV1ServerAuditLogsHandler,
  getApiV1ServerBlocklistAccountsHandler,
  postApiV1ServerBlocklistAccountsHandler,
  deleteApiV1ServerBlocklistAccountsAccountNameHandler,
  getApiV1ServerBlocklistServersHandler,
  postApiV1ServerBlocklistServersHandler,
  deleteApiV1ServerBlocklistServersHostHandler,
  getApiV1ServerFollowersHandler,
  deleteApiV1ServerFollowersNameWithHostHandler,
  postApiV1ServerFollowersNameWithHostAcceptHandler,
  postApiV1ServerFollowersNameWithHostRejectHandler,
  getApiV1ServerFollowingHandler,
  postApiV1ServerFollowingHandler,
  deleteApiV1ServerFollowingHostOrHandleHandler,
  getApiV1ServerLogsHandler,
  postApiV1ServerLogsClientHandler,
  getApiV1ServerRedundancyVideosHandler,
  postApiV1ServerRedundancyVideosHandler,
  deleteApiV1ServerRedundancyVideosRedundancyIdHandler,
  putApiV1ServerRedundancyHostHandler,
  getApiV1ServerStatsHandler,
  getApiV1UsersHandler,
  postApiV1UsersHandler,
  postApiV1UsersAskSendVerifyEmailHandler,
  getApiV1UsersMeHandler,
  putApiV1UsersMeHandler,
  getApiV1UsersMeAbusesHandler,
  deleteApiV1UsersMeAvatarHandler,
  postApiV1UsersMeAvatarPickHandler,
  getApiV1UsersMeHistoryVideosHandler,
  postApiV1UsersMeHistoryVideosRemoveHandler,
  deleteApiV1UsersMeHistoryVideosVideoIdHandler,
  putApiV1UsersMeNotificationSettingsHandler,
  getApiV1UsersMeNotificationsHandler,
  postApiV1UsersMeNotificationsReadHandler,
  postApiV1UsersMeNotificationsReadAllHandler,
  getApiV1UsersMeSubscriptionsHandler,
  postApiV1UsersMeSubscriptionsHandler,
  getApiV1UsersMeSubscriptionsExistHandler,
  getApiV1UsersMeSubscriptionsVideosHandler,
  getApiV1UsersMeSubscriptionsSubscriptionHandleHandler,
  deleteApiV1UsersMeSubscriptionsSubscriptionHandleHandler,
  getApiV1UsersMeVideoPlaylistsVideosExistHandler,
  getApiV1UsersMeVideoQuotaUsedHandler,
  getApiV1UsersMeVideosHandler,
  getApiV1UsersMeVideosImportsHandler,
  getApiV1UsersMeVideosVideoIdRatingHandler,
  postApiV1UsersRegisterHandler,
  getApiV1UsersRegistrationsHandler,
  postApiV1UsersRegistrationsAskSendVerifyEmailHandler,
  postApiV1UsersRegistrationsRequestHandler,
  deleteApiV1UsersRegistrationsRegistrationIdHandler,
  postApiV1UsersRegistrationsRegistrationIdAcceptHandler,
  postApiV1UsersRegistrationsRegistrationIdRejectHandler,
  postApiV1UsersRegistrationsRegistrationIdVerifyEmailHandler,
  postApiV1UsersRevokeTokenHandler,
  postApiV1UsersTokenHandler,
  getApiV1UsersIdHandler,
  putApiV1UsersIdHandler,
  deleteApiV1UsersIdHandler,
  postApiV1UsersIdTwoFactorConfirmRequestHandler,
  postApiV1UsersIdTwoFactorDisableHandler,
  postApiV1UsersIdTwoFactorRequestHandler,
  postApiV1UsersIdVerifyEmailHandler,
  postApiV1VideoChannelSyncsHandler,
  deleteApiV1VideoChannelSyncsChannelSyncIdHandler,
  postApiV1VideoChannelSyncsChannelSyncIdSyncHandler,
  getApiV1VideoChannelsHandler,
  postApiV1VideoChannelsHandler,
  getApiV1VideoChannelsChannelHandleHandler,
  putApiV1VideoChannelsChannelHandleHandler,
  deleteApiV1VideoChannelsChannelHandleHandler,
  deleteApiV1VideoChannelsChannelHandleAvatarHandler,
  postApiV1VideoChannelsChannelHandleAvatarPickHandler,
  deleteApiV1VideoChannelsChannelHandleBannerHandler,
  postApiV1VideoChannelsChannelHandleBannerPickHandler,
  getApiV1VideoChannelsChannelHandleFollowersHandler,
  postApiV1VideoChannelsChannelHandleImportVideosHandler,
  getApiV1VideoChannelsChannelHandleVideoPlaylistsHandler,
  getApiV1VideoChannelsChannelHandleVideosHandler,
  getApiV1VideoPlaylistsHandler,
  postApiV1VideoPlaylistsHandler,
  getApiV1VideoPlaylistsPrivaciesHandler,
  getApiV1VideoPlaylistsPlaylistIdHandler,
  putApiV1VideoPlaylistsPlaylistIdHandler,
  deleteApiV1VideoPlaylistsPlaylistIdHandler,
  getApiV1VideoPlaylistsPlaylistIdVideosHandler,
  postApiV1VideoPlaylistsPlaylistIdVideosHandler,
  postApiV1VideoPlaylistsPlaylistIdVideosReorderHandler,
  putApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementIdHandler,
  deleteApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementIdHandler,
  getApiV1VideosHandler,
  getApiV1VideosBlacklistHandler,
  getApiV1VideosCategoriesHandler,
  postApiV1VideosImportsHandler,
  deleteApiV1VideosImportsIdHandler,
  postApiV1VideosImportsIdCancelHandler,
  getApiV1VideosLanguagesHandler,
  getApiV1VideosLicencesHandler,
  postApiV1VideosLiveHandler,
  getApiV1VideosLiveIdHandler,
  putApiV1VideosLiveIdHandler,
  getApiV1VideosLiveIdSessionsHandler,
  getApiV1VideosOwnershipHandler,
  postApiV1VideosOwnershipIdAcceptHandler,
  postApiV1VideosOwnershipIdRefuseHandler,
  getApiV1VideosPrivaciesHandler,
  postApiV1VideosUploadHandler,
  putApiV1VideosUploadResumableHandler,
  postApiV1VideosUploadResumableHandler,
  deleteApiV1VideosUploadResumableHandler,
  getApiV1VideosIdHandler,
  putApiV1VideosIdHandler,
  deleteApiV1VideosIdHandler,
  postApiV1VideosIdBlacklistHandler,
  deleteApiV1VideosIdBlacklistHandler,
  getApiV1VideosIdCaptionsHandler,
  putApiV1VideosIdCaptionsCaptionLanguageHandler,
  deleteApiV1VideosIdCaptionsCaptionLanguageHandler,
  getApiV1VideosIdCommentThreadsHandler,
  postApiV1VideosIdCommentThreadsHandler,
  getApiV1VideosIdCommentThreadsThreadIdHandler,
  postApiV1VideosIdCommentsCommentIdHandler,
  deleteApiV1VideosIdCommentsCommentIdHandler,
  getApiV1VideosIdDescriptionHandler,
  postApiV1VideosIdGiveOwnershipHandler,
  deleteApiV1VideosIdHlsHandler,
  getApiV1VideosIdLiveSessionHandler,
  putApiV1VideosIdRateHandler,
  postApiV1VideosIdSourceHandler,
  getApiV1VideosIdStatsOverallHandler,
  getApiV1VideosIdStatsRetentionHandler,
  getApiV1VideosIdStatsTimeseriesMetricHandler,
  postApiV1VideosIdStudioEditHandler,
  postApiV1VideosIdTokenHandler,
  postApiV1VideosIdTranscodingHandler,
  postApiV1VideosIdViewsHandler,
  putApiV1VideosIdWatchingHandler,
  deleteApiV1VideosIdWebtorrentHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/abuses',
    getApiV1AbusesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/abuses',
    postApiV1AbusesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/abuses/:abuseId',
    putApiV1AbusesAbuseIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/abuses/:abuseId',
    deleteApiV1AbusesAbuseIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/abuses/:abuseId/messages',
    getApiV1AbusesAbuseIdMessagesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/abuses/:abuseId/messages',
    postApiV1AbusesAbuseIdMessagesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/abuses/:abuseId/messages/:abuseMessageId',
    deleteApiV1AbusesAbuseIdMessagesAbuseMessageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts',
    getApiV1AccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:name',
    getApiV1AccountsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:name/followers',
    getApiV1AccountsNameFollowersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:name/ratings',
    getApiV1AccountsNameRatingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:name/video-channel-syncs',
    getApiV1AccountsNameVideoChannelSyncsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:name/video-channels',
    getApiV1AccountsNameVideoChannelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:name/video-playlists',
    getApiV1AccountsNameVideoPlaylistsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:name/videos',
    getApiV1AccountsNameVideosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/blocklist/status',
    getApiV1BlocklistStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/config',
    getApiV1ConfigHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/config/about',
    getApiV1ConfigAboutHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/config/custom',
    getApiV1ConfigCustomHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/config/custom',
    putApiV1ConfigCustomHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/config/custom',
    deleteApiV1ConfigCustomHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/custom-pages/homepage/instance',
    getApiV1CustomPagesHomepageInstanceHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/custom-pages/homepage/instance',
    putApiV1CustomPagesHomepageInstanceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/jobs/pause',
    postApiV1JobsPauseHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/jobs/resume',
    postApiV1JobsResumeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/jobs/:state',
    getApiV1JobsStateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/metrics/playback',
    postApiV1MetricsPlaybackHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/oauth-clients/local',
    getApiV1OauthClientsLocalHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/plugins',
    getApiV1PluginsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/plugins/available',
    getApiV1PluginsAvailableHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/plugins/install',
    postApiV1PluginsInstallHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/plugins/uninstall',
    postApiV1PluginsUninstallHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/plugins/update',
    postApiV1PluginsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/plugins/:npmName',
    getApiV1PluginsNpmNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/plugins/:npmName/public-settings',
    getApiV1PluginsNpmNamePublicSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/plugins/:npmName/registered-settings',
    getApiV1PluginsNpmNameRegisteredSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/plugins/:npmName/settings',
    putApiV1PluginsNpmNameSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/search/video-channels',
    getApiV1SearchVideoChannelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/search/video-playlists',
    getApiV1SearchVideoPlaylistsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/search/videos',
    getApiV1SearchVideosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/server/audit-logs',
    getApiV1ServerAuditLogsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/server/blocklist/accounts',
    getApiV1ServerBlocklistAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/server/blocklist/accounts',
    postApiV1ServerBlocklistAccountsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/server/blocklist/accounts/:accountName',
    deleteApiV1ServerBlocklistAccountsAccountNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/server/blocklist/servers',
    getApiV1ServerBlocklistServersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/server/blocklist/servers',
    postApiV1ServerBlocklistServersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/server/blocklist/servers/:host',
    deleteApiV1ServerBlocklistServersHostHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/server/followers',
    getApiV1ServerFollowersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/server/followers/:nameWithHost',
    deleteApiV1ServerFollowersNameWithHostHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/server/followers/:nameWithHost/accept',
    postApiV1ServerFollowersNameWithHostAcceptHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/server/followers/:nameWithHost/reject',
    postApiV1ServerFollowersNameWithHostRejectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/server/following',
    getApiV1ServerFollowingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/server/following',
    postApiV1ServerFollowingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/server/following/:hostOrHandle',
    deleteApiV1ServerFollowingHostOrHandleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/server/logs',
    getApiV1ServerLogsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/server/logs/client',
    postApiV1ServerLogsClientHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/server/redundancy/videos',
    getApiV1ServerRedundancyVideosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/server/redundancy/videos',
    postApiV1ServerRedundancyVideosHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/server/redundancy/videos/:redundancyId',
    deleteApiV1ServerRedundancyVideosRedundancyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/server/redundancy/:host',
    putApiV1ServerRedundancyHostHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/server/stats',
    getApiV1ServerStatsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users',
    getApiV1UsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users',
    postApiV1UsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/ask-send-verify-email',
    postApiV1UsersAskSendVerifyEmailHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/me',
    getApiV1UsersMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/users/me',
    putApiV1UsersMeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/me/abuses',
    getApiV1UsersMeAbusesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/users/me/avatar',
    deleteApiV1UsersMeAvatarHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/me/avatar/pick',
    postApiV1UsersMeAvatarPickHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/me/history/videos',
    getApiV1UsersMeHistoryVideosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/me/history/videos/remove',
    postApiV1UsersMeHistoryVideosRemoveHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/users/me/history/videos/:videoId',
    deleteApiV1UsersMeHistoryVideosVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/users/me/notification-settings',
    putApiV1UsersMeNotificationSettingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/me/notifications',
    getApiV1UsersMeNotificationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/me/notifications/read',
    postApiV1UsersMeNotificationsReadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/me/notifications/read-all',
    postApiV1UsersMeNotificationsReadAllHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/me/subscriptions',
    getApiV1UsersMeSubscriptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/me/subscriptions',
    postApiV1UsersMeSubscriptionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/me/subscriptions/exist',
    getApiV1UsersMeSubscriptionsExistHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/me/subscriptions/videos',
    getApiV1UsersMeSubscriptionsVideosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/me/subscriptions/:subscriptionHandle',
    getApiV1UsersMeSubscriptionsSubscriptionHandleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/users/me/subscriptions/:subscriptionHandle',
    deleteApiV1UsersMeSubscriptionsSubscriptionHandleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/me/video-playlists/videos-exist',
    getApiV1UsersMeVideoPlaylistsVideosExistHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/me/video-quota-used',
    getApiV1UsersMeVideoQuotaUsedHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/me/videos',
    getApiV1UsersMeVideosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/me/videos/imports',
    getApiV1UsersMeVideosImportsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/me/videos/:videoId/rating',
    getApiV1UsersMeVideosVideoIdRatingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/register',
    postApiV1UsersRegisterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/registrations',
    getApiV1UsersRegistrationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/registrations/ask-send-verify-email',
    postApiV1UsersRegistrationsAskSendVerifyEmailHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/registrations/request',
    postApiV1UsersRegistrationsRequestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/users/registrations/:registrationId',
    deleteApiV1UsersRegistrationsRegistrationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/registrations/:registrationId/accept',
    postApiV1UsersRegistrationsRegistrationIdAcceptHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/registrations/:registrationId/reject',
    postApiV1UsersRegistrationsRegistrationIdRejectHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/registrations/:registrationId/verify-email',
    postApiV1UsersRegistrationsRegistrationIdVerifyEmailHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/revoke-token',
    postApiV1UsersRevokeTokenHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/token',
    postApiV1UsersTokenHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/:id',
    getApiV1UsersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/users/:id',
    putApiV1UsersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/users/:id',
    deleteApiV1UsersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/:id/two-factor/confirm-request',
    postApiV1UsersIdTwoFactorConfirmRequestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/:id/two-factor/disable',
    postApiV1UsersIdTwoFactorDisableHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/:id/two-factor/request',
    postApiV1UsersIdTwoFactorRequestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/:id/verify-email',
    postApiV1UsersIdVerifyEmailHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/video-channel-syncs',
    postApiV1VideoChannelSyncsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/video-channel-syncs/:channelSyncId',
    deleteApiV1VideoChannelSyncsChannelSyncIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/video-channel-syncs/:channelSyncId/sync',
    postApiV1VideoChannelSyncsChannelSyncIdSyncHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/video-channels',
    getApiV1VideoChannelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/video-channels',
    postApiV1VideoChannelsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/video-channels/:channelHandle',
    getApiV1VideoChannelsChannelHandleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/video-channels/:channelHandle',
    putApiV1VideoChannelsChannelHandleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/video-channels/:channelHandle',
    deleteApiV1VideoChannelsChannelHandleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/video-channels/:channelHandle/avatar',
    deleteApiV1VideoChannelsChannelHandleAvatarHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/video-channels/:channelHandle/avatar/pick',
    postApiV1VideoChannelsChannelHandleAvatarPickHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/video-channels/:channelHandle/banner',
    deleteApiV1VideoChannelsChannelHandleBannerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/video-channels/:channelHandle/banner/pick',
    postApiV1VideoChannelsChannelHandleBannerPickHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/video-channels/:channelHandle/followers',
    getApiV1VideoChannelsChannelHandleFollowersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/video-channels/:channelHandle/import-videos',
    postApiV1VideoChannelsChannelHandleImportVideosHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/video-channels/:channelHandle/video-playlists',
    getApiV1VideoChannelsChannelHandleVideoPlaylistsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/video-channels/:channelHandle/videos',
    getApiV1VideoChannelsChannelHandleVideosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/video-playlists',
    getApiV1VideoPlaylistsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/video-playlists',
    postApiV1VideoPlaylistsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/video-playlists/privacies',
    getApiV1VideoPlaylistsPrivaciesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/video-playlists/:playlistId',
    getApiV1VideoPlaylistsPlaylistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/video-playlists/:playlistId',
    putApiV1VideoPlaylistsPlaylistIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/video-playlists/:playlistId',
    deleteApiV1VideoPlaylistsPlaylistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/video-playlists/:playlistId/videos',
    getApiV1VideoPlaylistsPlaylistIdVideosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/video-playlists/:playlistId/videos',
    postApiV1VideoPlaylistsPlaylistIdVideosHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/video-playlists/:playlistId/videos/reorder',
    postApiV1VideoPlaylistsPlaylistIdVideosReorderHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/video-playlists/:playlistId/videos/:playlistElementId',
    putApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v1/video-playlists/:playlistId/videos/:playlistElementId',
    deleteApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos',
    getApiV1VideosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/blacklist',
    getApiV1VideosBlacklistHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/categories',
    getApiV1VideosCategoriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/videos/imports',
    postApiV1VideosImportsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/videos/imports/:id',
    deleteApiV1VideosImportsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/videos/imports/:id/cancel',
    postApiV1VideosImportsIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/languages',
    getApiV1VideosLanguagesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/licences',
    getApiV1VideosLicencesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/videos/live',
    postApiV1VideosLiveHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/live/:id',
    getApiV1VideosLiveIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/videos/live/:id',
    putApiV1VideosLiveIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/live/:id/sessions',
    getApiV1VideosLiveIdSessionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/ownership',
    getApiV1VideosOwnershipHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/videos/ownership/:id/accept',
    postApiV1VideosOwnershipIdAcceptHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/videos/ownership/:id/refuse',
    postApiV1VideosOwnershipIdRefuseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/privacies',
    getApiV1VideosPrivaciesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/videos/upload',
    postApiV1VideosUploadHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/videos/upload-resumable',
    putApiV1VideosUploadResumableHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/videos/upload-resumable',
    postApiV1VideosUploadResumableHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/videos/upload-resumable',
    deleteApiV1VideosUploadResumableHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/:id',
    getApiV1VideosIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/videos/:id',
    putApiV1VideosIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/videos/:id',
    deleteApiV1VideosIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/videos/:id/blacklist',
    postApiV1VideosIdBlacklistHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/videos/:id/blacklist',
    deleteApiV1VideosIdBlacklistHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/:id/captions',
    getApiV1VideosIdCaptionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/videos/:id/captions/:captionLanguage',
    putApiV1VideosIdCaptionsCaptionLanguageHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/videos/:id/captions/:captionLanguage',
    deleteApiV1VideosIdCaptionsCaptionLanguageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/:id/comment-threads',
    getApiV1VideosIdCommentThreadsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/videos/:id/comment-threads',
    postApiV1VideosIdCommentThreadsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/:id/comment-threads/:threadId',
    getApiV1VideosIdCommentThreadsThreadIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/videos/:id/comments/:commentId',
    postApiV1VideosIdCommentsCommentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/videos/:id/comments/:commentId',
    deleteApiV1VideosIdCommentsCommentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/:id/description',
    getApiV1VideosIdDescriptionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/videos/:id/give-ownership',
    postApiV1VideosIdGiveOwnershipHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/videos/:id/hls',
    deleteApiV1VideosIdHlsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/:id/live-session',
    getApiV1VideosIdLiveSessionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/videos/:id/rate',
    putApiV1VideosIdRateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/videos/:id/source',
    postApiV1VideosIdSourceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/:id/stats/overall',
    getApiV1VideosIdStatsOverallHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/:id/stats/retention',
    getApiV1VideosIdStatsRetentionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/:id/stats/timeseries/:metric',
    getApiV1VideosIdStatsTimeseriesMetricHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/videos/:id/studio/edit',
    postApiV1VideosIdStudioEditHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/videos/:id/token',
    postApiV1VideosIdTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/videos/:id/transcoding',
    postApiV1VideosIdTranscodingHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/videos/:id/views',
    postApiV1VideosIdViewsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/videos/:id/watching',
    putApiV1VideosIdWatchingHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/videos/:id/webtorrent',
    deleteApiV1VideosIdWebtorrentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
