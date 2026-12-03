import { Hono } from 'hono'
import {
  getAdminStatusHandler,
  optionsAdminStatusHandler,
  postAdminDisconnectHandler,
  optionsAdminDisconnectHandler,
  getAdminServerconfigHandler,
  optionsAdminServerconfigHandler,
  getAdminViewersOverTimeHandler,
  optionsAdminViewersOverTimeHandler,
  getAdminViewersHandler,
  optionsAdminViewersHandler,
  getAdminViewersPlaybackHandler,
  optionsAdminViewersPlaybackHandler,
  getAdminHardwarestatsHandler,
  optionsAdminHardwarestatsHandler,
  getAdminChatClientsHandler,
  optionsAdminChatClientsHandler,
  getAdminChatMessagesHandler,
  optionsAdminChatMessagesHandler,
  postAdminChatMessagevisibilityHandler,
  optionsAdminChatMessagevisibilityHandler,
  postAdminChatUsersSetenabledHandler,
  optionsAdminChatUsersSetenabledHandler,
  getAdminChatUsersDisabledHandler,
  optionsAdminChatUsersDisabledHandler,
  postAdminChatUsersIpbansCreateHandler,
  optionsAdminChatUsersIpbansCreateHandler,
  postAdminChatUsersIpbansRemoveHandler,
  optionsAdminChatUsersIpbansRemoveHandler,
  getAdminChatUsersIpbansHandler,
  optionsAdminChatUsersIpbansHandler,
  postAdminChatUsersSetmoderatorHandler,
  optionsAdminChatUsersSetmoderatorHandler,
  getAdminChatUsersModeratorsHandler,
  optionsAdminChatUsersModeratorsHandler,
  getAdminUsersHandler,
  optionsAdminUsersHandler,
  postAdminUsersDeleteHandler,
  optionsAdminUsersDeleteHandler,
  getAdminLogsHandler,
  optionsAdminLogsHandler,
  getAdminLogsWarningsHandler,
  optionsAdminLogsWarningsHandler,
  getAdminFollowersHandler,
  optionsAdminFollowersHandler,
  getAdminFollowersPendingHandler,
  optionsAdminFollowersPendingHandler,
  getAdminFollowersBlockedHandler,
  optionsAdminFollowersBlockedHandler,
  getAdminFollowersDirectoryHandler,
  optionsAdminFollowersDirectoryHandler,
  postAdminFollowersApproveHandler,
  optionsAdminFollowersApproveHandler,
  postAdminFollowersRemoveHandler,
  optionsAdminFollowersRemoveHandler,
  postAdminEmojiUploadHandler,
  optionsAdminEmojiUploadHandler,
  postAdminEmojiDeleteHandler,
  optionsAdminEmojiDeleteHandler,
  postAdminConfigAdminpassHandler,
  optionsAdminConfigAdminpassHandler,
  postAdminConfigStreamkeysHandler,
  optionsAdminConfigStreamkeysHandler,
  postAdminConfigPagecontentHandler,
  optionsAdminConfigPagecontentHandler,
  postAdminConfigStreamtitleHandler,
  optionsAdminConfigStreamtitleHandler,
  postAdminConfigNameHandler,
  optionsAdminConfigNameHandler,
  postAdminConfigServersummaryHandler,
  optionsAdminConfigServersummaryHandler,
  postAdminConfigOfflinemessageHandler,
  optionsAdminConfigOfflinemessageHandler,
  postAdminConfigWelcomemessageHandler,
  optionsAdminConfigWelcomemessageHandler,
  postAdminConfigChatDisableHandler,
  optionsAdminConfigChatDisableHandler,
  postAdminConfigChatJoinmessagesenabledHandler,
  optionsAdminConfigChatJoinmessagesenabledHandler,
  postAdminConfigChatEstablishedusermodeHandler,
  optionsAdminConfigChatEstablishedusermodeHandler,
  postAdminConfigChatForbiddenusernamesHandler,
  optionsAdminConfigChatForbiddenusernamesHandler,
  postAdminConfigChatSuggestedusernamesHandler,
  optionsAdminConfigChatSuggestedusernamesHandler,
  postAdminConfigChatSpamprotectionenabledHandler,
  optionsAdminConfigChatSpamprotectionenabledHandler,
  postAdminConfigChatSlurfilterenabledHandler,
  optionsAdminConfigChatSlurfilterenabledHandler,
  postAdminConfigChatRequireauthenticationHandler,
  optionsAdminConfigChatRequireauthenticationHandler,
  postAdminConfigVideoCodecHandler,
  optionsAdminConfigVideoCodecHandler,
  postAdminConfigVideoStreamlatencylevelHandler,
  optionsAdminConfigVideoStreamlatencylevelHandler,
  postAdminConfigVideoStreamoutputvariantsHandler,
  optionsAdminConfigVideoStreamoutputvariantsHandler,
  postAdminConfigAppearanceHandler,
  optionsAdminConfigAppearanceHandler,
  postAdminConfigLogoHandler,
  optionsAdminConfigLogoHandler,
  postAdminConfigFaviconHandler,
  deleteAdminConfigFaviconHandler,
  optionsAdminConfigFaviconHandler,
  postAdminConfigTagsHandler,
  optionsAdminConfigTagsHandler,
  postAdminConfigFfmpegpathHandler,
  optionsAdminConfigFfmpegpathHandler,
  postAdminConfigWebserverportHandler,
  optionsAdminConfigWebserverportHandler,
  postAdminConfigWebserveripHandler,
  optionsAdminConfigWebserveripHandler,
  postAdminConfigRtmpserverportHandler,
  optionsAdminConfigRtmpserverportHandler,
  postAdminConfigRtmpserverbindaddressHandler,
  optionsAdminConfigRtmpserverbindaddressHandler,
  postAdminConfigSockethostoverrideHandler,
  optionsAdminConfigSockethostoverrideHandler,
  postAdminConfigVideoservingendpointHandler,
  optionsAdminConfigVideoservingendpointHandler,
  postAdminConfigNsfwHandler,
  optionsAdminConfigNsfwHandler,
  postAdminConfigAutoplayHandler,
  optionsAdminConfigAutoplayHandler,
  postAdminConfigDirectoryenabledHandler,
  optionsAdminConfigDirectoryenabledHandler,
  postAdminConfigSocialhandlesHandler,
  optionsAdminConfigSocialhandlesHandler,
  postAdminConfigS3Handler,
  optionsAdminConfigS3Handler,
  postAdminConfigServerurlHandler,
  optionsAdminConfigServerurlHandler,
  postAdminConfigExternalactionsHandler,
  optionsAdminConfigExternalactionsHandler,
  postAdminConfigCustomstylesHandler,
  optionsAdminConfigCustomstylesHandler,
  postAdminConfigCustomjavascriptHandler,
  optionsAdminConfigCustomjavascriptHandler,
  postAdminConfigHideviewercountHandler,
  optionsAdminConfigHideviewercountHandler,
  postAdminConfigDisablesearchindexingHandler,
  optionsAdminConfigDisablesearchindexingHandler,
  postAdminConfigFederationEnableHandler,
  optionsAdminConfigFederationEnableHandler,
  postAdminConfigFederationPrivateHandler,
  optionsAdminConfigFederationPrivateHandler,
  postAdminConfigFederationShowengagementHandler,
  optionsAdminConfigFederationShowengagementHandler,
  postAdminConfigFederationEnablequotesHandler,
  optionsAdminConfigFederationEnablequotesHandler,
  postAdminConfigFederationHidefollowersHandler,
  optionsAdminConfigFederationHidefollowersHandler,
  postAdminConfigFederationUsernameHandler,
  optionsAdminConfigFederationUsernameHandler,
  postAdminConfigFederationLivemessageHandler,
  optionsAdminConfigFederationLivemessageHandler,
  postAdminConfigFederationBlockdomainsHandler,
  optionsAdminConfigFederationBlockdomainsHandler,
  getAdminFederationServersHandler,
  postAdminFederationServersHandler,
  optionsAdminFederationServersHandler,
  deleteAdminFederationServersIdHandler,
  optionsAdminFederationServersIdHandler,
  putAdminFederationServersIdReorderHandler,
  optionsAdminFederationServersIdReorderHandler,
  getAdminFederationFeatureRequestsHandler,
  postAdminConfigNotificationsDiscordHandler,
  optionsAdminConfigNotificationsDiscordHandler,
  postAdminConfigNotificationsBrowserHandler,
  optionsAdminConfigNotificationsBrowserHandler,
  getAdminWebhooksHandler,
  optionsAdminWebhooksHandler,
  postAdminWebhooksDeleteHandler,
  optionsAdminWebhooksDeleteHandler,
  postAdminWebhooksCreateHandler,
  optionsAdminWebhooksCreateHandler,
  getAdminAccesstokensHandler,
  optionsAdminAccesstokensHandler,
  postAdminAccesstokensDeleteHandler,
  optionsAdminAccesstokensDeleteHandler,
  postAdminAccesstokensCreateHandler,
  optionsAdminAccesstokensCreateHandler,
  postAdminYpResetHandler,
  optionsAdminYpResetHandler,
  getAdminMetricsVideoHandler,
  optionsAdminMetricsVideoHandler,
  getAdminPrometheusHandler,
  putAdminPrometheusHandler,
  postAdminPrometheusHandler,
  deleteAdminPrometheusHandler,
  optionsAdminPrometheusHandler,
  postAdminFederationSendHandler,
  optionsAdminFederationSendHandler,
  getAdminFederationActionsHandler,
  optionsAdminFederationActionsHandler,
} from '../routes'

export const adminHandler = new Hono()
  .get(
    '/admin/status',
    getAdminStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/status',
    optionsAdminStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/disconnect',
    postAdminDisconnectHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/disconnect',
    optionsAdminDisconnectHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/serverconfig',
    getAdminServerconfigHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/serverconfig',
    optionsAdminServerconfigHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/viewersOverTime',
    getAdminViewersOverTimeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/viewersOverTime',
    optionsAdminViewersOverTimeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/viewers',
    getAdminViewersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/viewers',
    optionsAdminViewersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/viewers/playback',
    getAdminViewersPlaybackHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/viewers/playback',
    optionsAdminViewersPlaybackHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/hardwarestats',
    getAdminHardwarestatsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/hardwarestats',
    optionsAdminHardwarestatsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/chat/clients',
    getAdminChatClientsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/chat/clients',
    optionsAdminChatClientsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/chat/messages',
    getAdminChatMessagesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/chat/messages',
    optionsAdminChatMessagesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/chat/messagevisibility',
    postAdminChatMessagevisibilityHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/chat/messagevisibility',
    optionsAdminChatMessagevisibilityHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/chat/users/setenabled',
    postAdminChatUsersSetenabledHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/chat/users/setenabled',
    optionsAdminChatUsersSetenabledHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/chat/users/disabled',
    getAdminChatUsersDisabledHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/chat/users/disabled',
    optionsAdminChatUsersDisabledHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/chat/users/ipbans/create',
    postAdminChatUsersIpbansCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/chat/users/ipbans/create',
    optionsAdminChatUsersIpbansCreateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/chat/users/ipbans/remove',
    postAdminChatUsersIpbansRemoveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/chat/users/ipbans/remove',
    optionsAdminChatUsersIpbansRemoveHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/chat/users/ipbans',
    getAdminChatUsersIpbansHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/chat/users/ipbans',
    optionsAdminChatUsersIpbansHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/chat/users/setmoderator',
    postAdminChatUsersSetmoderatorHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/chat/users/setmoderator',
    optionsAdminChatUsersSetmoderatorHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/chat/users/moderators',
    getAdminChatUsersModeratorsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/chat/users/moderators',
    optionsAdminChatUsersModeratorsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/users',
    getAdminUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/users',
    optionsAdminUsersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/users/delete',
    postAdminUsersDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/users/delete',
    optionsAdminUsersDeleteHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/logs',
    getAdminLogsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/logs',
    optionsAdminLogsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/logs/warnings',
    getAdminLogsWarningsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/logs/warnings',
    optionsAdminLogsWarningsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/followers',
    getAdminFollowersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/followers',
    optionsAdminFollowersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/followers/pending',
    getAdminFollowersPendingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/followers/pending',
    optionsAdminFollowersPendingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/followers/blocked',
    getAdminFollowersBlockedHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/followers/blocked',
    optionsAdminFollowersBlockedHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/followers/directory',
    getAdminFollowersDirectoryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/followers/directory',
    optionsAdminFollowersDirectoryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/followers/approve',
    postAdminFollowersApproveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/followers/approve',
    optionsAdminFollowersApproveHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/followers/remove',
    postAdminFollowersRemoveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/followers/remove',
    optionsAdminFollowersRemoveHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/emoji/upload',
    postAdminEmojiUploadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/emoji/upload',
    optionsAdminEmojiUploadHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/emoji/delete',
    postAdminEmojiDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/emoji/delete',
    optionsAdminEmojiDeleteHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/adminpass',
    postAdminConfigAdminpassHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/adminpass',
    optionsAdminConfigAdminpassHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/streamkeys',
    postAdminConfigStreamkeysHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/streamkeys',
    optionsAdminConfigStreamkeysHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/pagecontent',
    postAdminConfigPagecontentHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/pagecontent',
    optionsAdminConfigPagecontentHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/streamtitle',
    postAdminConfigStreamtitleHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/streamtitle',
    optionsAdminConfigStreamtitleHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/name',
    postAdminConfigNameHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/name',
    optionsAdminConfigNameHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/serversummary',
    postAdminConfigServersummaryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/serversummary',
    optionsAdminConfigServersummaryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/offlinemessage',
    postAdminConfigOfflinemessageHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/offlinemessage',
    optionsAdminConfigOfflinemessageHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/welcomemessage',
    postAdminConfigWelcomemessageHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/welcomemessage',
    optionsAdminConfigWelcomemessageHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/chat/disable',
    postAdminConfigChatDisableHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/chat/disable',
    optionsAdminConfigChatDisableHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/chat/joinmessagesenabled',
    postAdminConfigChatJoinmessagesenabledHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/chat/joinmessagesenabled',
    optionsAdminConfigChatJoinmessagesenabledHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/chat/establishedusermode',
    postAdminConfigChatEstablishedusermodeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/chat/establishedusermode',
    optionsAdminConfigChatEstablishedusermodeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/chat/forbiddenusernames',
    postAdminConfigChatForbiddenusernamesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/chat/forbiddenusernames',
    optionsAdminConfigChatForbiddenusernamesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/chat/suggestedusernames',
    postAdminConfigChatSuggestedusernamesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/chat/suggestedusernames',
    optionsAdminConfigChatSuggestedusernamesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/chat/spamprotectionenabled',
    postAdminConfigChatSpamprotectionenabledHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/chat/spamprotectionenabled',
    optionsAdminConfigChatSpamprotectionenabledHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/chat/slurfilterenabled',
    postAdminConfigChatSlurfilterenabledHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/chat/slurfilterenabled',
    optionsAdminConfigChatSlurfilterenabledHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/chat/requireauthentication',
    postAdminConfigChatRequireauthenticationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/chat/requireauthentication',
    optionsAdminConfigChatRequireauthenticationHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/video/codec',
    postAdminConfigVideoCodecHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/video/codec',
    optionsAdminConfigVideoCodecHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/video/streamlatencylevel',
    postAdminConfigVideoStreamlatencylevelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/video/streamlatencylevel',
    optionsAdminConfigVideoStreamlatencylevelHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/video/streamoutputvariants',
    postAdminConfigVideoStreamoutputvariantsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/video/streamoutputvariants',
    optionsAdminConfigVideoStreamoutputvariantsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/appearance',
    postAdminConfigAppearanceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/appearance',
    optionsAdminConfigAppearanceHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/logo',
    postAdminConfigLogoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/logo',
    optionsAdminConfigLogoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/favicon',
    postAdminConfigFaviconHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/config/favicon',
    deleteAdminConfigFaviconHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/favicon',
    optionsAdminConfigFaviconHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/tags',
    postAdminConfigTagsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/tags',
    optionsAdminConfigTagsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/ffmpegpath',
    postAdminConfigFfmpegpathHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/ffmpegpath',
    optionsAdminConfigFfmpegpathHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/webserverport',
    postAdminConfigWebserverportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/webserverport',
    optionsAdminConfigWebserverportHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/webserverip',
    postAdminConfigWebserveripHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/webserverip',
    optionsAdminConfigWebserveripHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/rtmpserverport',
    postAdminConfigRtmpserverportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/rtmpserverport',
    optionsAdminConfigRtmpserverportHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/rtmpserverbindaddress',
    postAdminConfigRtmpserverbindaddressHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/rtmpserverbindaddress',
    optionsAdminConfigRtmpserverbindaddressHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/sockethostoverride',
    postAdminConfigSockethostoverrideHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/sockethostoverride',
    optionsAdminConfigSockethostoverrideHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/videoservingendpoint',
    postAdminConfigVideoservingendpointHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/videoservingendpoint',
    optionsAdminConfigVideoservingendpointHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/nsfw',
    postAdminConfigNsfwHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/nsfw',
    optionsAdminConfigNsfwHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/autoplay',
    postAdminConfigAutoplayHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/autoplay',
    optionsAdminConfigAutoplayHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/directoryenabled',
    postAdminConfigDirectoryenabledHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/directoryenabled',
    optionsAdminConfigDirectoryenabledHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/socialhandles',
    postAdminConfigSocialhandlesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/socialhandles',
    optionsAdminConfigSocialhandlesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/s3',
    postAdminConfigS3Handler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/s3',
    optionsAdminConfigS3Handler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/serverurl',
    postAdminConfigServerurlHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/serverurl',
    optionsAdminConfigServerurlHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/externalactions',
    postAdminConfigExternalactionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/externalactions',
    optionsAdminConfigExternalactionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/customstyles',
    postAdminConfigCustomstylesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/customstyles',
    optionsAdminConfigCustomstylesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/customjavascript',
    postAdminConfigCustomjavascriptHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/customjavascript',
    optionsAdminConfigCustomjavascriptHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/hideviewercount',
    postAdminConfigHideviewercountHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/hideviewercount',
    optionsAdminConfigHideviewercountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/disablesearchindexing',
    postAdminConfigDisablesearchindexingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/disablesearchindexing',
    optionsAdminConfigDisablesearchindexingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/federation/enable',
    postAdminConfigFederationEnableHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/federation/enable',
    optionsAdminConfigFederationEnableHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/federation/private',
    postAdminConfigFederationPrivateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/federation/private',
    optionsAdminConfigFederationPrivateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/federation/showengagement',
    postAdminConfigFederationShowengagementHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/federation/showengagement',
    optionsAdminConfigFederationShowengagementHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/federation/enablequotes',
    postAdminConfigFederationEnablequotesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/federation/enablequotes',
    optionsAdminConfigFederationEnablequotesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/federation/hidefollowers',
    postAdminConfigFederationHidefollowersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/federation/hidefollowers',
    optionsAdminConfigFederationHidefollowersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/federation/username',
    postAdminConfigFederationUsernameHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/federation/username',
    optionsAdminConfigFederationUsernameHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/federation/livemessage',
    postAdminConfigFederationLivemessageHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/federation/livemessage',
    optionsAdminConfigFederationLivemessageHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/federation/blockdomains',
    postAdminConfigFederationBlockdomainsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/federation/blockdomains',
    optionsAdminConfigFederationBlockdomainsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/federation/servers',
    getAdminFederationServersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/federation/servers',
    postAdminFederationServersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/federation/servers',
    optionsAdminFederationServersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/federation/servers/:id',
    deleteAdminFederationServersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/federation/servers/:id',
    optionsAdminFederationServersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/federation/servers/:id/reorder',
    putAdminFederationServersIdReorderHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/federation/servers/:id/reorder',
    optionsAdminFederationServersIdReorderHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/federation/feature-requests',
    getAdminFederationFeatureRequestsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/notifications/discord',
    postAdminConfigNotificationsDiscordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/notifications/discord',
    optionsAdminConfigNotificationsDiscordHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/config/notifications/browser',
    postAdminConfigNotificationsBrowserHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/config/notifications/browser',
    optionsAdminConfigNotificationsBrowserHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/webhooks',
    getAdminWebhooksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/webhooks',
    optionsAdminWebhooksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/webhooks/delete',
    postAdminWebhooksDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/webhooks/delete',
    optionsAdminWebhooksDeleteHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/webhooks/create',
    postAdminWebhooksCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/webhooks/create',
    optionsAdminWebhooksCreateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/accesstokens',
    getAdminAccesstokensHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/accesstokens',
    optionsAdminAccesstokensHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/accesstokens/delete',
    postAdminAccesstokensDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/accesstokens/delete',
    optionsAdminAccesstokensDeleteHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/accesstokens/create',
    postAdminAccesstokensCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/accesstokens/create',
    optionsAdminAccesstokensCreateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/yp/reset',
    postAdminYpResetHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/yp/reset',
    optionsAdminYpResetHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/metrics/video',
    getAdminMetricsVideoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/metrics/video',
    optionsAdminMetricsVideoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/prometheus',
    getAdminPrometheusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/prometheus',
    putAdminPrometheusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/prometheus',
    postAdminPrometheusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/prometheus',
    deleteAdminPrometheusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/prometheus',
    optionsAdminPrometheusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/federation/send',
    postAdminFederationSendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/federation/send',
    optionsAdminFederationSendHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/federation/actions',
    getAdminFederationActionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/admin/federation/actions',
    optionsAdminFederationActionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
