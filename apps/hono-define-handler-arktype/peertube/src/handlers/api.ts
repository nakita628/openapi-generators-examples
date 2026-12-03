import { Hono } from 'hono'
import {
  getApiV1AccountsNameHandler,
  getApiV1AccountsNameVideosHandler,
  getApiV1AccountsNameFollowersHandler,
  getApiV1AccountsHandler,
  getApiV1ConfigHandler,
  getApiV1ConfigAboutHandler,
  getApiV1ConfigCustomHandler,
  putApiV1ConfigCustomHandler,
  deleteApiV1ConfigCustomHandler,
  postApiV1ConfigInstanceBannerPickHandler,
  deleteApiV1ConfigInstanceBannerHandler,
  postApiV1ConfigInstanceAvatarPickHandler,
  deleteApiV1ConfigInstanceAvatarHandler,
  postApiV1ConfigInstanceLogoLogoTypePickHandler,
  deleteApiV1ConfigInstanceLogoLogoTypeHandler,
  getApiV1CustomPagesHomepageInstanceHandler,
  putApiV1CustomPagesHomepageInstanceHandler,
  postApiV1JobsPauseHandler,
  postApiV1JobsResumeHandler,
  getApiV1JobsStateHandler,
  postApiV1JobsJobTypeJobIdCancelHandler,
  getApiV1ServerFollowersHandler,
  deleteApiV1ServerFollowersHandleHandler,
  postApiV1ServerFollowersHandleRejectHandler,
  postApiV1ServerFollowersHandleAcceptHandler,
  getApiV1ServerFollowingHandler,
  postApiV1ServerFollowingHandler,
  deleteApiV1ServerFollowingHostOrHandleHandler,
  getApiV1UsersHandler,
  postApiV1UsersHandler,
  getApiV1UsersIdHandler,
  putApiV1UsersIdHandler,
  deleteApiV1UsersIdHandler,
  postApiV1UsersIdBlockHandler,
  postApiV1UsersIdUnblockHandler,
  getApiV1OauthClientsLocalHandler,
  postApiV1UsersTokenHandler,
  postApiV1UsersRevokeTokenHandler,
  getApiV1UsersIdTokenSessionsHandler,
  postApiV1UsersIdTokenSessionsTokenSessionIdRevokeHandler,
  postApiV1UsersAskSendVerifyEmailHandler,
  postApiV1UsersRegistrationsAskSendVerifyEmailHandler,
  postApiV1UsersIdVerifyEmailHandler,
  postApiV1UsersRegistrationsRegistrationIdVerifyEmailHandler,
  postApiV1UsersAskResetPasswordHandler,
  postApiV1UsersIdResetPasswordHandler,
  postApiV1UsersIdTwoFactorRequestHandler,
  postApiV1UsersIdTwoFactorConfirmRequestHandler,
  postApiV1UsersIdTwoFactorDisableHandler,
  putApiV1UsersUserIdImportsImportResumableHandler,
  postApiV1UsersUserIdImportsImportResumableHandler,
  deleteApiV1UsersUserIdImportsImportResumableHandler,
  getApiV1UsersUserIdImportsLatestHandler,
  postApiV1UsersUserIdExportsRequestHandler,
  getApiV1UsersUserIdExportsHandler,
  deleteApiV1UsersUserIdExportsIdHandler,
  getApiV1UsersMeHandler,
  putApiV1UsersMeHandler,
  deleteApiV1UsersMeHandler,
  getApiV1UsersMeVideosCommentsHandler,
  getApiV1UsersMeVideosImportsHandler,
  getApiV1UsersMeVideoQuotaUsedHandler,
  getApiV1UsersMeVideosVideoIdOrUUIDRatingHandler,
  getApiV1UsersMeVideosHandler,
  getApiV1UsersMeSubscriptionsHandler,
  postApiV1UsersMeSubscriptionsHandler,
  getApiV1UsersMeSubscriptionsExistHandler,
  getApiV1UsersMeSubscriptionsVideosHandler,
  getApiV1UsersMeSubscriptionsSubscriptionHandleHandler,
  deleteApiV1UsersMeSubscriptionsSubscriptionHandleHandler,
  getApiV1UsersMeNotificationsHandler,
  postApiV1UsersMeNotificationsReadHandler,
  postApiV1UsersMeNotificationsReadAllHandler,
  putApiV1UsersMeNotificationSettingsHandler,
  postApiV1UsersMeNewFeatureInfoReadHandler,
  getApiV1UsersMeHistoryVideosHandler,
  deleteApiV1UsersMeHistoryVideosVideoIdOrUUIDHandler,
  postApiV1UsersMeHistoryVideosRemoveHandler,
  postApiV1UsersMeAvatarPickHandler,
  deleteApiV1UsersMeAvatarHandler,
  postApiV1UsersRegisterHandler,
  postApiV1UsersRegistrationsRequestHandler,
  postApiV1UsersRegistrationsRegistrationIdAcceptHandler,
  postApiV1UsersRegistrationsRegistrationIdRejectHandler,
  deleteApiV1UsersRegistrationsRegistrationIdHandler,
  getApiV1UsersRegistrationsHandler,
  getApiV1VideosOwnershipHandler,
  postApiV1VideosOwnershipIdAcceptHandler,
  postApiV1VideosOwnershipIdRefuseHandler,
  deleteApiV1VideosOwnershipIdHandler,
  getApiV1VideosVideoIdOrUUIDOwnershipHandler,
  postApiV1VideosVideoIdOrUUIDGiveOwnershipHandler,
  getApiV1VideoChannelsOwnershipHandler,
  postApiV1VideoChannelsOwnershipIdAcceptHandler,
  postApiV1VideoChannelsOwnershipIdRefuseHandler,
  deleteApiV1VideoChannelsOwnershipIdHandler,
  getApiV1VideoChannelsChannelHandleOwnershipHandler,
  postApiV1VideoChannelsChannelHandleGiveOwnershipHandler,
  postApiV1VideosIdTokenHandler,
  postApiV1VideosIdStudioEditHandler,
  postApiV1VideosIdDuplicateHandler,
  getApiV1VideosHandler,
  getApiV1RecommendationsVideosHandler,
  getApiV1VideosCategoriesHandler,
  getApiV1VideosLicencesHandler,
  getApiV1VideosLanguagesHandler,
  getApiV1VideosPrivaciesHandler,
  getApiV1VideosIdHandler,
  putApiV1VideosIdHandler,
  deleteApiV1VideosIdHandler,
  postApiV1VideosIdViewsHandler,
  getApiV1VideosIdStatsOverallHandler,
  getApiV1VideosIdStatsUserAgentHandler,
  getApiV1VideosIdStatsRetentionHandler,
  getApiV1VideosIdStatsTimeseriesMetricHandler,
  postApiV1VideosUploadHandler,
  putApiV1VideosUploadResumableHandler,
  postApiV1VideosUploadResumableHandler,
  deleteApiV1VideosUploadResumableHandler,
  postApiV1VideosImportsHandler,
  postApiV1VideosImportsIdCancelHandler,
  postApiV1VideosImportsIdRetryHandler,
  postApiV1VideosIdImportRetryHandler,
  deleteApiV1VideosImportsIdHandler,
  postApiV1VideosLiveHandler,
  getApiV1VideosLiveIdHandler,
  putApiV1VideosLiveIdHandler,
  getApiV1VideosLiveIdSessionsHandler,
  getApiV1VideosIdLiveSessionHandler,
  getApiV1VideosIdSourceHandler,
  deleteApiV1VideosIdSourceFileHandler,
  putApiV1VideosIdSourceReplaceResumableHandler,
  postApiV1VideosIdSourceReplaceResumableHandler,
  deleteApiV1VideosIdSourceReplaceResumableHandler,
  getApiV1UsersMeAbusesHandler,
  getApiV1AbusesHandler,
  postApiV1AbusesHandler,
  putApiV1AbusesAbuseIdHandler,
  deleteApiV1AbusesAbuseIdHandler,
  getApiV1AbusesAbuseIdMessagesHandler,
  postApiV1AbusesAbuseIdMessagesHandler,
  deleteApiV1AbusesAbuseIdMessagesAbuseMessageIdHandler,
  putApiV1VideosIdBlacklistHandler,
  postApiV1VideosIdBlacklistHandler,
  deleteApiV1VideosIdBlacklistHandler,
  getApiV1VideosBlacklistHandler,
  getApiV1VideosIdStoryboardsHandler,
  getApiV1VideosIdCaptionsHandler,
  postApiV1VideosIdCaptionsGenerateHandler,
  putApiV1VideosIdCaptionsCaptionLanguageHandler,
  deleteApiV1VideosIdCaptionsCaptionLanguageHandler,
  getApiV1VideosIdChaptersHandler,
  putApiV1VideosIdChaptersHandler,
  getApiV1VideosIdEmbedPrivacyHandler,
  putApiV1VideosIdEmbedPrivacyHandler,
  getApiV1VideosIdEmbedPrivacyAllowedHandler,
  getApiV1VideosIdPasswordsHandler,
  putApiV1VideosIdPasswordsHandler,
  postApiV1VideosIdPasswordsHandler,
  deleteApiV1VideosIdPasswordsPasswordIdHandler,
  getApiV1VideoChannelsHandler,
  postApiV1VideoChannelsHandler,
  getApiV1VideoChannelsChannelHandleHandler,
  putApiV1VideoChannelsChannelHandleHandler,
  deleteApiV1VideoChannelsChannelHandleHandler,
  getApiV1VideoChannelsChannelHandleVideosHandler,
  getApiV1VideoChannelsChannelHandleActivitiesHandler,
  getApiV1VideoChannelsChannelHandleVideoPlaylistsHandler,
  postApiV1VideoChannelsChannelHandleVideoPlaylistsReorderHandler,
  getApiV1VideoChannelsChannelHandleFollowersHandler,
  postApiV1VideoChannelsChannelHandleAvatarPickHandler,
  deleteApiV1VideoChannelsChannelHandleAvatarHandler,
  postApiV1VideoChannelsChannelHandleBannerPickHandler,
  deleteApiV1VideoChannelsChannelHandleBannerHandler,
  postApiV1VideoChannelsChannelHandleImportVideosHandler,
  postApiV1VideoChannelSyncsHandler,
  deleteApiV1VideoChannelSyncsChannelSyncIdHandler,
  postApiV1VideoChannelSyncsChannelSyncIdSyncHandler,
  getApiV1PlayerSettingsVideosIdHandler,
  putApiV1PlayerSettingsVideosIdHandler,
  getApiV1PlayerSettingsVideoChannelsChannelHandleHandler,
  putApiV1PlayerSettingsVideoChannelsChannelHandleHandler,
  getApiV1VideoPlaylistsPrivaciesHandler,
  getApiV1VideoPlaylistsHandler,
  postApiV1VideoPlaylistsHandler,
  getApiV1VideoPlaylistsPlaylistIdHandler,
  putApiV1VideoPlaylistsPlaylistIdHandler,
  deleteApiV1VideoPlaylistsPlaylistIdHandler,
  getApiV1VideoPlaylistsPlaylistIdVideosHandler,
  postApiV1VideoPlaylistsPlaylistIdVideosHandler,
  postApiV1VideoPlaylistsPlaylistIdVideosReorderHandler,
  putApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementIdHandler,
  deleteApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementIdHandler,
  getApiV1UsersMeVideoPlaylistsVideosExistHandler,
  getApiV1AccountsNameVideoPlaylistsHandler,
  getApiV1AccountsNameVideoChannelsHandler,
  getApiV1AccountsNameVideoChannelSyncsHandler,
  getApiV1AccountsNameRatingsHandler,
  getApiV1VideosIdCommentThreadsHandler,
  postApiV1VideosIdCommentThreadsHandler,
  getApiV1VideosIdCommentThreadsThreadIdHandler,
  getApiV1VideosIdCommentsCommentIdRepliesHandler,
  getApiV1VideosCommentsHandler,
  postApiV1VideosIdCommentsCommentIdHandler,
  deleteApiV1VideosIdCommentsCommentIdHandler,
  postApiV1VideosIdCommentsCommentIdApproveHandler,
  putApiV1VideosIdRateHandler,
  deleteApiV1VideosIdHlsHandler,
  deleteApiV1VideosIdWebVideosHandler,
  postApiV1VideosIdTranscodingHandler,
  getApiV1SearchVideosHandler,
  getApiV1SearchVideoChannelsHandler,
  getApiV1SearchVideoPlaylistsHandler,
  getApiV1BlocklistStatusHandler,
  getApiV1UsersMeBlocklistAccountsHandler,
  postApiV1UsersMeBlocklistAccountsHandler,
  deleteApiV1UsersMeBlocklistAccountsAccountNameHandler,
  getApiV1UsersMeBlocklistServersHandler,
  postApiV1UsersMeBlocklistServersHandler,
  deleteApiV1UsersMeBlocklistServersHostHandler,
  getApiV1ServerBlocklistAccountsHandler,
  postApiV1ServerBlocklistAccountsHandler,
  deleteApiV1ServerBlocklistAccountsAccountNameHandler,
  getApiV1ServerBlocklistServersHandler,
  postApiV1ServerBlocklistServersHandler,
  deleteApiV1ServerBlocklistServersHostHandler,
  getApiV1ServerBlocklistSubscriptionsHandler,
  postApiV1ServerBlocklistSubscriptionsHandler,
  deleteApiV1ServerBlocklistSubscriptionsIdHandler,
  getApiV1ServerBlocklistPublicLogHandler,
  putApiV1ServerRedundancyHostHandler,
  getApiV1ServerRedundancyVideosHandler,
  postApiV1ServerRedundancyVideosHandler,
  deleteApiV1ServerRedundancyVideosRedundancyIdHandler,
  getApiV1ServerStatsHandler,
  postApiV1ServerContactHandler,
  getApiV1ServerDebugHandler,
  postApiV1ServerDebugRunCommandHandler,
  postApiV1ServerLogsClientHandler,
  getApiV1ServerLogsHandler,
  getApiV1ServerAuditLogsHandler,
  getApiV1PluginsHandler,
  getApiV1PluginsAvailableHandler,
  postApiV1PluginsInstallHandler,
  postApiV1PluginsUpdateHandler,
  postApiV1PluginsUninstallHandler,
  getApiV1PluginsNpmNameHandler,
  putApiV1PluginsNpmNameSettingsHandler,
  getApiV1PluginsNpmNamePublicSettingsHandler,
  getApiV1PluginsNpmNameRegisteredSettingsHandler,
  postApiV1MetricsPlaybackHandler,
  postApiV1RunnersRegistrationTokensGenerateHandler,
  deleteApiV1RunnersRegistrationTokensRegistrationTokenIdHandler,
  getApiV1RunnersRegistrationTokensHandler,
  postApiV1RunnersRegisterHandler,
  postApiV1RunnersUnregisterHandler,
  deleteApiV1RunnersRunnerIdHandler,
  getApiV1RunnersHandler,
  postApiV1RunnersJobsRequestHandler,
  postApiV1RunnersJobsJobUUIDAcceptHandler,
  postApiV1RunnersJobsJobUUIDAbortHandler,
  postApiV1RunnersJobsJobUUIDUpdateHandler,
  postApiV1RunnersJobsJobUUIDErrorHandler,
  postApiV1RunnersJobsJobUUIDSuccessHandler,
  postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQualityAudioHandler,
  postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQualityHandler,
  postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDThumbnailsMaxQualityHandler,
  postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDPreviewsMaxQualityHandler,
  postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDStudioTaskFilesFilenameHandler,
  postApiV1RunnersJobsJobUUIDCancelHandler,
  deleteApiV1RunnersJobsJobUUIDHandler,
  getApiV1RunnersJobsHandler,
  getApiV1AutomaticTagsPoliciesAccountsAccountNameCommentsHandler,
  putApiV1AutomaticTagsPoliciesAccountsAccountNameCommentsHandler,
  getApiV1AutomaticTagsAccountsAccountNameAvailableHandler,
  getApiV1AutomaticTagsServerAvailableHandler,
  getApiV1AutomaticTagsPoliciesServerVideosHandler,
  putApiV1AutomaticTagsPoliciesServerVideosHandler,
  getApiV1WatchedWordsAccountsAccountNameListsHandler,
  postApiV1WatchedWordsAccountsAccountNameListsHandler,
  putApiV1WatchedWordsAccountsAccountNameListsListIdHandler,
  deleteApiV1WatchedWordsAccountsAccountNameListsListIdHandler,
  getApiV1WatchedWordsServerListsHandler,
  postApiV1WatchedWordsServerListsHandler,
  putApiV1WatchedWordsServerListsListIdHandler,
  deleteApiV1WatchedWordsServerListsListIdHandler,
  getApiV1WatchedWordsAccountsAccountNameSubscriptionsHandler,
  postApiV1WatchedWordsAccountsAccountNameSubscriptionsHandler,
  deleteApiV1WatchedWordsAccountsAccountNameSubscriptionsIdHandler,
  getApiV1WatchedWordsServerSubscriptionsHandler,
  postApiV1WatchedWordsServerSubscriptionsHandler,
  deleteApiV1WatchedWordsServerSubscriptionsIdHandler,
  postApiV1ClientConfigUpdateLanguageHandler,
  postApiV1ClientConfigUpdateInterfaceLanguageHandler,
  getApiV1VideoChannelsChannelHandleCollaboratorsHandler,
  postApiV1VideoChannelsChannelHandleCollaboratorsInviteHandler,
  postApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdAcceptHandler,
  postApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdRejectHandler,
  deleteApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/accounts/:name',
    getApiV1AccountsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:name/videos',
    getApiV1AccountsNameVideosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:name/followers',
    getApiV1AccountsNameFollowersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts',
    getApiV1AccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/config',
    getApiV1ConfigHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/config/about',
    getApiV1ConfigAboutHandler(async (c, { header }) => { throw new Error('Not implemented') }),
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
  .post(
    '/api/v1/config/instance-banner/pick',
    postApiV1ConfigInstanceBannerPickHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/config/instance-banner',
    deleteApiV1ConfigInstanceBannerHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/config/instance-avatar/pick',
    postApiV1ConfigInstanceAvatarPickHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/config/instance-avatar',
    deleteApiV1ConfigInstanceAvatarHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/config/instance-logo/:logoType/pick',
    postApiV1ConfigInstanceLogoLogoTypePickHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/config/instance-logo/:logoType',
    deleteApiV1ConfigInstanceLogoLogoTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
    postApiV1JobsPauseHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/jobs/resume',
    postApiV1JobsResumeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/jobs/:state',
    getApiV1JobsStateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/jobs/:jobType/:jobId/cancel',
    postApiV1JobsJobTypeJobIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/server/followers',
    getApiV1ServerFollowersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/server/followers/:handle',
    deleteApiV1ServerFollowersHandleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/server/followers/:handle/reject',
    postApiV1ServerFollowersHandleRejectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/server/followers/:handle/accept',
    postApiV1ServerFollowersHandleAcceptHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
    '/api/v1/users',
    getApiV1UsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users',
    postApiV1UsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
    '/api/v1/users/:id/block',
    postApiV1UsersIdBlockHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/:id/unblock',
    postApiV1UsersIdUnblockHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/oauth-clients/local',
    getApiV1OauthClientsLocalHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/token',
    postApiV1UsersTokenHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/revoke-token',
    postApiV1UsersRevokeTokenHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/:id/token-sessions',
    getApiV1UsersIdTokenSessionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/:id/token-sessions/:tokenSessionId/revoke',
    postApiV1UsersIdTokenSessionsTokenSessionIdRevokeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/ask-send-verify-email',
    postApiV1UsersAskSendVerifyEmailHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/registrations/ask-send-verify-email',
    postApiV1UsersRegistrationsAskSendVerifyEmailHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/:id/verify-email',
    postApiV1UsersIdVerifyEmailHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/registrations/:registrationId/verify-email',
    postApiV1UsersRegistrationsRegistrationIdVerifyEmailHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/ask-reset-password',
    postApiV1UsersAskResetPasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/:id/reset-password',
    postApiV1UsersIdResetPasswordHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/:id/two-factor/request',
    postApiV1UsersIdTwoFactorRequestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/:id/two-factor/confirm-request',
    postApiV1UsersIdTwoFactorConfirmRequestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/:id/two-factor/disable',
    postApiV1UsersIdTwoFactorDisableHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/users/:userId/imports/import-resumable',
    putApiV1UsersUserIdImportsImportResumableHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/:userId/imports/import-resumable',
    postApiV1UsersUserIdImportsImportResumableHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/users/:userId/imports/import-resumable',
    deleteApiV1UsersUserIdImportsImportResumableHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/:userId/imports/latest',
    getApiV1UsersUserIdImportsLatestHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/:userId/exports/request',
    postApiV1UsersUserIdExportsRequestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/:userId/exports',
    getApiV1UsersUserIdExportsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/users/:userId/exports/:id',
    deleteApiV1UsersUserIdExportsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/me',
    getApiV1UsersMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/users/me',
    putApiV1UsersMeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/users/me',
    deleteApiV1UsersMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/me/videos/comments',
    getApiV1UsersMeVideosCommentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/me/videos/imports',
    getApiV1UsersMeVideosImportsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/me/video-quota-used',
    getApiV1UsersMeVideoQuotaUsedHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/me/videos/:videoIdOrUUID/rating',
    getApiV1UsersMeVideosVideoIdOrUUIDRatingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/me/videos',
    getApiV1UsersMeVideosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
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
  .put(
    '/api/v1/users/me/notification-settings',
    putApiV1UsersMeNotificationSettingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/me/new-feature-info/read',
    postApiV1UsersMeNewFeatureInfoReadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/me/history/videos',
    getApiV1UsersMeHistoryVideosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/users/me/history/videos/:videoIdOrUUID',
    deleteApiV1UsersMeHistoryVideosVideoIdOrUUIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/me/history/videos/remove',
    postApiV1UsersMeHistoryVideosRemoveHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/me/avatar/pick',
    postApiV1UsersMeAvatarPickHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/users/me/avatar',
    deleteApiV1UsersMeAvatarHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/register',
    postApiV1UsersRegisterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/registrations/request',
    postApiV1UsersRegistrationsRequestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/registrations/:registrationId/accept',
    postApiV1UsersRegistrationsRegistrationIdAcceptHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/registrations/:registrationId/reject',
    postApiV1UsersRegistrationsRegistrationIdRejectHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/users/registrations/:registrationId',
    deleteApiV1UsersRegistrationsRegistrationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/registrations',
    getApiV1UsersRegistrationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/ownership',
    getApiV1VideosOwnershipHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/videos/ownership/:id/accept',
    postApiV1VideosOwnershipIdAcceptHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/videos/ownership/:id/refuse',
    postApiV1VideosOwnershipIdRefuseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/videos/ownership/:id',
    deleteApiV1VideosOwnershipIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/:videoIdOrUUID/ownership',
    getApiV1VideosVideoIdOrUUIDOwnershipHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/videos/:videoIdOrUUID/give-ownership',
    postApiV1VideosVideoIdOrUUIDGiveOwnershipHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/video-channels/ownership',
    getApiV1VideoChannelsOwnershipHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/video-channels/ownership/:id/accept',
    postApiV1VideoChannelsOwnershipIdAcceptHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/video-channels/ownership/:id/refuse',
    postApiV1VideoChannelsOwnershipIdRefuseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/video-channels/ownership/:id',
    deleteApiV1VideoChannelsOwnershipIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/video-channels/:channelHandle/ownership',
    getApiV1VideoChannelsChannelHandleOwnershipHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/video-channels/:channelHandle/give-ownership',
    postApiV1VideoChannelsChannelHandleGiveOwnershipHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/videos/:id/token',
    postApiV1VideosIdTokenHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/videos/:id/studio/edit',
    postApiV1VideosIdStudioEditHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/videos/:id/duplicate',
    postApiV1VideosIdDuplicateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos',
    getApiV1VideosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/recommendations/videos',
    getApiV1RecommendationsVideosHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/categories',
    getApiV1VideosCategoriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/licences',
    getApiV1VideosLicencesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/languages',
    getApiV1VideosLanguagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/privacies',
    getApiV1VideosPrivaciesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/:id',
    getApiV1VideosIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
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
    '/api/v1/videos/:id/views',
    postApiV1VideosIdViewsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/:id/stats/overall',
    getApiV1VideosIdStatsOverallHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/:id/stats/user-agent',
    getApiV1VideosIdStatsUserAgentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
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
  .post(
    '/api/v1/videos/imports',
    postApiV1VideosImportsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/videos/imports/:id/cancel',
    postApiV1VideosImportsIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/videos/imports/:id/retry',
    postApiV1VideosImportsIdRetryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/videos/:id/import/retry',
    postApiV1VideosIdImportRetryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/videos/imports/:id',
    deleteApiV1VideosImportsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
    getApiV1VideosLiveIdSessionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/:id/live-session',
    getApiV1VideosIdLiveSessionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/:id/source',
    getApiV1VideosIdSourceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/videos/:id/source/file',
    deleteApiV1VideosIdSourceFileHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/videos/:id/source/replace-resumable',
    putApiV1VideosIdSourceReplaceResumableHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/videos/:id/source/replace-resumable',
    postApiV1VideosIdSourceReplaceResumableHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/videos/:id/source/replace-resumable',
    deleteApiV1VideosIdSourceReplaceResumableHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/me/abuses',
    getApiV1UsersMeAbusesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/abuses',
    getApiV1AbusesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/abuses',
    postApiV1AbusesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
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
  .put(
    '/api/v1/videos/:id/blacklist',
    putApiV1VideosIdBlacklistHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/videos/:id/blacklist',
    postApiV1VideosIdBlacklistHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/videos/:id/blacklist',
    deleteApiV1VideosIdBlacklistHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/blacklist',
    getApiV1VideosBlacklistHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/:id/storyboards',
    getApiV1VideosIdStoryboardsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/:id/captions',
    getApiV1VideosIdCaptionsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/videos/:id/captions/generate',
    postApiV1VideosIdCaptionsGenerateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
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
    '/api/v1/videos/:id/chapters',
    getApiV1VideosIdChaptersHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/videos/:id/chapters',
    putApiV1VideosIdChaptersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/:id/embed-privacy',
    getApiV1VideosIdEmbedPrivacyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/videos/:id/embed-privacy',
    putApiV1VideosIdEmbedPrivacyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/:id/embed-privacy/allowed',
    getApiV1VideosIdEmbedPrivacyAllowedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/:id/passwords',
    getApiV1VideosIdPasswordsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/videos/:id/passwords',
    putApiV1VideosIdPasswordsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/videos/:id/passwords',
    postApiV1VideosIdPasswordsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/videos/:id/passwords/:passwordId',
    deleteApiV1VideosIdPasswordsPasswordIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
  .get(
    '/api/v1/video-channels/:channelHandle/videos',
    getApiV1VideoChannelsChannelHandleVideosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/video-channels/:channelHandle/activities',
    getApiV1VideoChannelsChannelHandleActivitiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/video-channels/:channelHandle/video-playlists',
    getApiV1VideoChannelsChannelHandleVideoPlaylistsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/video-channels/:channelHandle/video-playlists/reorder',
    postApiV1VideoChannelsChannelHandleVideoPlaylistsReorderHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/video-channels/:channelHandle/followers',
    getApiV1VideoChannelsChannelHandleFollowersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/video-channels/:channelHandle/avatar/pick',
    postApiV1VideoChannelsChannelHandleAvatarPickHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/video-channels/:channelHandle/avatar',
    deleteApiV1VideoChannelsChannelHandleAvatarHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/video-channels/:channelHandle/banner/pick',
    postApiV1VideoChannelsChannelHandleBannerPickHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/video-channels/:channelHandle/banner',
    deleteApiV1VideoChannelsChannelHandleBannerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/video-channels/:channelHandle/import-videos',
    postApiV1VideoChannelsChannelHandleImportVideosHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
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
    '/api/v1/player-settings/videos/:id',
    getApiV1PlayerSettingsVideosIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/player-settings/videos/:id',
    putApiV1PlayerSettingsVideosIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/player-settings/video-channels/:channelHandle',
    getApiV1PlayerSettingsVideoChannelsChannelHandleHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/player-settings/video-channels/:channelHandle',
    putApiV1PlayerSettingsVideoChannelsChannelHandleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/video-playlists/privacies',
    getApiV1VideoPlaylistsPrivaciesHandler(async (c) => { throw new Error('Not implemented') }),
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
    '/api/v1/users/me/video-playlists/videos-exist',
    getApiV1UsersMeVideoPlaylistsVideosExistHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:name/video-playlists',
    getApiV1AccountsNameVideoPlaylistsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:name/video-channels',
    getApiV1AccountsNameVideoChannelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:name/video-channel-syncs',
    getApiV1AccountsNameVideoChannelSyncsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/accounts/:name/ratings',
    getApiV1AccountsNameRatingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/:id/comment-threads',
    getApiV1VideosIdCommentThreadsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/videos/:id/comment-threads',
    postApiV1VideosIdCommentThreadsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/:id/comment-threads/:threadId',
    getApiV1VideosIdCommentThreadsThreadIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/:id/comments/:commentId/replies',
    getApiV1VideosIdCommentsCommentIdRepliesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/videos/comments',
    getApiV1VideosCommentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/videos/:id/comments/:commentId',
    postApiV1VideosIdCommentsCommentIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/videos/:id/comments/:commentId',
    deleteApiV1VideosIdCommentsCommentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/videos/:id/comments/:commentId/approve',
    postApiV1VideosIdCommentsCommentIdApproveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/videos/:id/rate',
    putApiV1VideosIdRateHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/videos/:id/hls',
    deleteApiV1VideosIdHlsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/videos/:id/web-videos',
    deleteApiV1VideosIdWebVideosHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/videos/:id/transcoding',
    postApiV1VideosIdTranscodingHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/search/videos',
    getApiV1SearchVideosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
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
    '/api/v1/blocklist/status',
    getApiV1BlocklistStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/me/blocklist/accounts',
    getApiV1UsersMeBlocklistAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/me/blocklist/accounts',
    postApiV1UsersMeBlocklistAccountsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/users/me/blocklist/accounts/:accountName',
    deleteApiV1UsersMeBlocklistAccountsAccountNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/me/blocklist/servers',
    getApiV1UsersMeBlocklistServersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/me/blocklist/servers',
    postApiV1UsersMeBlocklistServersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/users/me/blocklist/servers/:host',
    deleteApiV1UsersMeBlocklistServersHostHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
    '/api/v1/server/blocklist/subscriptions',
    getApiV1ServerBlocklistSubscriptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/server/blocklist/subscriptions',
    postApiV1ServerBlocklistSubscriptionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/server/blocklist/subscriptions/:id',
    deleteApiV1ServerBlocklistSubscriptionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/server/blocklist/public-log',
    getApiV1ServerBlocklistPublicLogHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/server/redundancy/:host',
    putApiV1ServerRedundancyHostHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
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
  .get(
    '/api/v1/server/stats',
    getApiV1ServerStatsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/server/contact',
    postApiV1ServerContactHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/server/debug',
    getApiV1ServerDebugHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/server/debug/run-command',
    postApiV1ServerDebugRunCommandHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/server/logs/client',
    postApiV1ServerLogsClientHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/server/logs',
    getApiV1ServerLogsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/server/audit-logs',
    getApiV1ServerAuditLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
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
    '/api/v1/plugins/update',
    postApiV1PluginsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/plugins/uninstall',
    postApiV1PluginsUninstallHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/plugins/:npmName',
    getApiV1PluginsNpmNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/plugins/:npmName/settings',
    putApiV1PluginsNpmNameSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/plugins/:npmName/public-settings',
    getApiV1PluginsNpmNamePublicSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/plugins/:npmName/registered-settings',
    getApiV1PluginsNpmNameRegisteredSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/metrics/playback',
    postApiV1MetricsPlaybackHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/runners/registration-tokens/generate',
    postApiV1RunnersRegistrationTokensGenerateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/runners/registration-tokens/:registrationTokenId',
    deleteApiV1RunnersRegistrationTokensRegistrationTokenIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/runners/registration-tokens',
    getApiV1RunnersRegistrationTokensHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/runners/register',
    postApiV1RunnersRegisterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/runners/unregister',
    postApiV1RunnersUnregisterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/runners/:runnerId',
    deleteApiV1RunnersRunnerIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/runners',
    getApiV1RunnersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/runners/jobs/request',
    postApiV1RunnersJobsRequestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/runners/jobs/:jobUUID/accept',
    postApiV1RunnersJobsJobUUIDAcceptHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/runners/jobs/:jobUUID/abort',
    postApiV1RunnersJobsJobUUIDAbortHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/runners/jobs/:jobUUID/update',
    postApiV1RunnersJobsJobUUIDUpdateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/runners/jobs/:jobUUID/error',
    postApiV1RunnersJobsJobUUIDErrorHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/runners/jobs/:jobUUID/success',
    postApiV1RunnersJobsJobUUIDSuccessHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/runners/jobs/:jobUUID/files/videos/:videoIdOrUUID/max-quality/audio',
    postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQualityAudioHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/runners/jobs/:jobUUID/files/videos/:videoIdOrUUID/max-quality',
    postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQualityHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/runners/jobs/:jobUUID/files/videos/:videoIdOrUUID/thumbnails/max-quality',
    postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDThumbnailsMaxQualityHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/runners/jobs/:jobUUID/files/videos/:videoIdOrUUID/previews/max-quality',
    postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDPreviewsMaxQualityHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/runners/jobs/:jobUUID/files/videos/:videoIdOrUUID/studio/task-files/:filename',
    postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDStudioTaskFilesFilenameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/runners/jobs/:jobUUID/cancel',
    postApiV1RunnersJobsJobUUIDCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/runners/jobs/:jobUUID',
    deleteApiV1RunnersJobsJobUUIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/runners/jobs',
    getApiV1RunnersJobsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/automatic-tags/policies/accounts/:accountName/comments',
    getApiV1AutomaticTagsPoliciesAccountsAccountNameCommentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/automatic-tags/policies/accounts/:accountName/comments',
    putApiV1AutomaticTagsPoliciesAccountsAccountNameCommentsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/automatic-tags/accounts/:accountName/available',
    getApiV1AutomaticTagsAccountsAccountNameAvailableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/automatic-tags/server/available',
    getApiV1AutomaticTagsServerAvailableHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/automatic-tags/policies/server/videos',
    getApiV1AutomaticTagsPoliciesServerVideosHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/automatic-tags/policies/server/videos',
    putApiV1AutomaticTagsPoliciesServerVideosHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watched-words/accounts/:accountName/lists',
    getApiV1WatchedWordsAccountsAccountNameListsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/watched-words/accounts/:accountName/lists',
    postApiV1WatchedWordsAccountsAccountNameListsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/watched-words/accounts/:accountName/lists/:listId',
    putApiV1WatchedWordsAccountsAccountNameListsListIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/watched-words/accounts/:accountName/lists/:listId',
    deleteApiV1WatchedWordsAccountsAccountNameListsListIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watched-words/server/lists',
    getApiV1WatchedWordsServerListsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/watched-words/server/lists',
    postApiV1WatchedWordsServerListsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/watched-words/server/lists/:listId',
    putApiV1WatchedWordsServerListsListIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/watched-words/server/lists/:listId',
    deleteApiV1WatchedWordsServerListsListIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watched-words/accounts/:accountName/subscriptions',
    getApiV1WatchedWordsAccountsAccountNameSubscriptionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/watched-words/accounts/:accountName/subscriptions',
    postApiV1WatchedWordsAccountsAccountNameSubscriptionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/watched-words/accounts/:accountName/subscriptions/:id',
    deleteApiV1WatchedWordsAccountsAccountNameSubscriptionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watched-words/server/subscriptions',
    getApiV1WatchedWordsServerSubscriptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/watched-words/server/subscriptions',
    postApiV1WatchedWordsServerSubscriptionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/watched-words/server/subscriptions/:id',
    deleteApiV1WatchedWordsServerSubscriptionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/client-config/update-language',
    postApiV1ClientConfigUpdateLanguageHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/client-config/update-interface-language',
    postApiV1ClientConfigUpdateInterfaceLanguageHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/video-channels/:channelHandle/collaborators',
    getApiV1VideoChannelsChannelHandleCollaboratorsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/video-channels/:channelHandle/collaborators/invite',
    postApiV1VideoChannelsChannelHandleCollaboratorsInviteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/video-channels/:channelHandle/collaborators/:collaboratorId/accept',
    postApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdAcceptHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/video-channels/:channelHandle/collaborators/:collaboratorId/reject',
    postApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdRejectHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v1/video-channels/:channelHandle/collaborators/:collaboratorId',
    deleteApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
