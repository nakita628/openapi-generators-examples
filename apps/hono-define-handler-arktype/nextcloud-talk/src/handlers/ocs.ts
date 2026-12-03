import { Hono } from 'hono'
import {
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarHandler,
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarHandler,
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarEmojiHandler,
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarDarkHandler,
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMatrixAvatarSizeHandler,
  getOcsV2PhpAppsSpreedApiApiVersionBanTokenHandler,
  postOcsV2PhpAppsSpreedApiApiVersionBanTokenHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionBanTokenBanIdHandler,
  getOcsV2PhpAppsSpreedApiApiVersionBotTokenHandler,
  postOcsV2PhpAppsSpreedApiApiVersionBotTokenBotIdHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionBotTokenBotIdHandler,
  postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenHandler,
  postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenBroadcastHandler,
  postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenAttendeesHandler,
  postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistanceHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistanceHandler,
  postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRoomsHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRoomsHandler,
  postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenSwitchHandler,
  getOcsV2PhpAppsSpreedApiApiVersionDashboardEventsHandler,
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMutualEventsHandler,
  getOcsV2PhpAppsSpreedApiApiVersionCallTokenHandler,
  putOcsV2PhpAppsSpreedApiApiVersionCallTokenHandler,
  postOcsV2PhpAppsSpreedApiApiVersionCallTokenHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionCallTokenHandler,
  getOcsV2PhpAppsSpreedApiApiVersionCallTokenDownloadHandler,
  putOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationHandler,
  postOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationHandler,
  postOcsV2PhpAppsSpreedApiApiVersionCallTokenRingAttendeeIdHandler,
  postOcsV2PhpAppsSpreedApiApiVersionCallTokenDialoutAttendeeIdHandler,
  getOcsV2PhpAppsSpreedApiApiVersionCallTokenNotificationStateHandler,
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenHandler,
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenHandler,
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleHandler,
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleHandler,
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageIdHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageIdHandler,
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenShareHandler,
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenShareHandler,
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenSummarizeHandler,
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdContextHandler,
  putOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdHandler,
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderHandler,
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderHandler,
  getOcsV2PhpAppsSpreedApiApiVersionChatUpcomingRemindersHandler,
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenReadHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenReadHandler,
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenShareOverviewHandler,
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinSelfHandler,
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenMentionsHandler,
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachmentFolderHandler,
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachmentHandler,
  getOcsV2PhpAppsSpreedApiApiVersionTagsHandler,
  postOcsV2PhpAppsSpreedApiApiVersionTagsHandler,
  putOcsV2PhpAppsSpreedApiApiVersionTagsTagIdHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionTagsTagIdHandler,
  putOcsV2PhpAppsSpreedApiApiVersionTagsReorderHandler,
  putOcsV2PhpAppsSpreedApiApiVersionTagsTagIdCollapsedHandler,
  getOcsV2PhpAppsSpreedApiApiVersionFileFileIdHandler,
  getOcsV2PhpAppsSpreedApiApiVersionPublicshareShareTokenHandler,
  postOcsV2PhpAppsSpreedApiApiVersionGuestTokenNameHandler,
  postOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenHandler,
  getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionLanguagesHandler,
  getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTranslationLanguagesHandler,
  postOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenLanguageHandler,
  postOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenTargetLanguageHandler,
  getOcsV2PhpAppsSpreedApiApiVersionMatrixAccountHandler,
  putOcsV2PhpAppsSpreedApiApiVersionMatrixAccountHandler,
  postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccountHandler,
  postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountCheckHandler,
  getOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationHandler,
  putOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationHandler,
  postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationHandler,
  postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountBackupHandler,
  getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryRoomsHandler,
  getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryUsersHandler,
  postOcsV2PhpAppsSpreedApiApiVersionMatrixInviteIdHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionMatrixInviteIdHandler,
  postOcsV2PhpAppsSpreedApiApiVersionMatrixRoomHandler,
  postOcsV2PhpAppsSpreedApiApiVersionMatrixRoomJoinHandler,
  getOcsV2PhpAppsSpreedApiApiVersionBridgeTokenHandler,
  putOcsV2PhpAppsSpreedApiApiVersionBridgeTokenHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionBridgeTokenHandler,
  getOcsV2PhpAppsSpreedApiApiVersionBridgeTokenProcessHandler,
  postOcsV2PhpAppsSpreedApiApiVersionPollTokenHandler,
  postOcsV2PhpAppsSpreedApiApiVersionPollTokenDraftPollIdHandler,
  getOcsV2PhpAppsSpreedApiApiVersionPollTokenDraftsHandler,
  getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdHandler,
  postOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdHandler,
  getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdExportFormatHandler,
  getOcsV2PhpAppsSpreedApiApiVersionPresetsRoomHandler,
  postOcsV2PhpAppsSpreedApiApiVersionPublicshareauthHandler,
  getOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdHandler,
  postOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdHandler,
  postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionRecordingTokenHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionRecordingTokenNotificationHandler,
  postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRetryHandler,
  postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenShareChatHandler,
  getOcsV2PhpAppsSpreedApiApiVersionRoomHandler,
  postOcsV2PhpAppsSpreedApiApiVersionRoomHandler,
  getOcsV2PhpAppsSpreedApiApiVersionListedRoomHandler,
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsHandler,
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenHandler,
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenHandler,
  getOcsV2PhpAppsSpreedApiApiVersionRoomNoteToSelfHandler,
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavoriteHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavoriteHandler,
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotifyHandler,
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotifyCallsHandler,
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenDescriptionHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenObjectHandler,
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsHandler,
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsHandler,
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsHandler,
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsParticipantsHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsSelfHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesHandler,
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublicHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublicHandler,
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenReadOnlyHandler,
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenListableHandler,
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenMentionPermissionsHandler,
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenPasswordHandler,
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchiveHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchiveHandler,
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserveHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserveHandler,
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenTagsHandler,
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportantHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportantHandler,
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitiveHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitiveHandler,
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActiveHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActiveHandler,
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsStateHandler,
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenModeratorsHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenModeratorsHandler,
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenPermissionsModeHandler,
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissionsHandler,
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissionsAllHandler,
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarLobbyHandler,
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarSipHandler,
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenRecordingConsentHandler,
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsResendInvitationsHandler,
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenMessageExpirationHandler,
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportEmailsHandler,
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenCapabilitiesHandler,
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenMeetingHandler,
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenMuteHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenMuteHandler,
  postOcsV2PhpAppsSpreedApiApiVersionSettingsUserHandler,
  getOcsV2PhpAppsSpreedApiApiVersionSignalingSettingsHandler,
  getOcsV2PhpAppsSpreedApiApiVersionSignalingTokenHandler,
  postOcsV2PhpAppsSpreedApiApiVersionSignalingTokenHandler,
  postOcsV2PhpAppsSpreedTempUserAvatarHandler,
  deleteOcsV2PhpAppsSpreedTempUserAvatarHandler,
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsRecentHandler,
  getOcsV2PhpAppsSpreedApiApiVersionChatSubscribedThreadsHandler,
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadIdHandler,
  putOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadIdHandler,
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsMessageIdNotifyHandler,
  getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeHandler,
  getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeDarkHandler,
  getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeHandler,
  getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeDarkHandler,
  postOcsV2PhpAppsSpreedApiApiVersionFederationInvitationIdHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionFederationInvitationIdHandler,
  getOcsV2PhpAppsSpreedApiApiVersionFederationInvitationHandler,
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActiveHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActiveHandler,
  postOcsV2PhpAppsSpreedApiApiVersionBotTokenMessageHandler,
  postOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageIdHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageIdHandler,
  postOcsV2PhpAppsSpreedApiApiVersionBotAskFeaturesHandler,
  getOcsV2PhpAppsSpreedApiApiVersionBotAdminHandler,
  getOcsV2PhpAppsSpreedApiApiVersionCertificateExpirationHandler,
  postOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverRequesttrialHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverDeleteHandler,
  getOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverHandler,
  postOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverHandler,
  putOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdHandler,
  postOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdTestHandler,
  getOcsV2PhpAppsSpreedApiApiVersionBridgeVersionHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionBridgeHandler,
  getOcsV2PhpAppsSpreedApiApiVersionRecordingWelcomeServerIdHandler,
  postOcsV2PhpAppsSpreedApiApiVersionSettingsSipHandler,
  getOcsV2PhpAppsSpreedApiApiVersionSignalingWelcomeServerIdHandler,
  postOcsV2PhpAppsSpreedApiApiVersionRecordingBackendHandler,
  postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRequestUploadHandler,
  postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenStoreHandler,
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenPinPinHandler,
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialinHandler,
  postOcsV2PhpAppsSpreedApiApiVersionRoomDirectDialInHandler,
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialoutHandler,
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenOpenDialInHandler,
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenRejectedDialoutHandler,
  postOcsV2PhpAppsSpreedApiApiVersionSignalingBackendHandler,
} from '../routes'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/avatar',
    getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/avatar',
    postOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/avatar',
    deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/avatar/emoji',
    postOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarEmojiHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/avatar/dark',
    getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarDarkHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/matrix-avatar/:size',
    getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMatrixAvatarSizeHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/ban/:token',
    getOcsV2PhpAppsSpreedApiApiVersionBanTokenHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/ban/:token',
    postOcsV2PhpAppsSpreedApiApiVersionBanTokenHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/ban/:token/:banId',
    deleteOcsV2PhpAppsSpreedApiApiVersionBanTokenBanIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bot/:token',
    getOcsV2PhpAppsSpreedApiApiVersionBotTokenHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bot/:token/:botId',
    postOcsV2PhpAppsSpreedApiApiVersionBotTokenBotIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bot/:token/:botId',
    deleteOcsV2PhpAppsSpreedApiApiVersionBotTokenBotIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token',
    postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token',
    deleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token/broadcast',
    postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenBroadcastHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token/attendees',
    postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenAttendeesHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token/request-assistance',
    postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistanceHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token/request-assistance',
    deleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistanceHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token/rooms',
    postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRoomsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token/rooms',
    deleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRoomsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token/switch',
    postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenSwitchHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/dashboard/events',
    getOcsV2PhpAppsSpreedApiApiVersionDashboardEventsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/mutual-events',
    getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMutualEventsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token',
    getOcsV2PhpAppsSpreedApiApiVersionCallTokenHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token',
    putOcsV2PhpAppsSpreedApiApiVersionCallTokenHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token',
    postOcsV2PhpAppsSpreedApiApiVersionCallTokenHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token',
    deleteOcsV2PhpAppsSpreedApiApiVersionCallTokenHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token/download',
    getOcsV2PhpAppsSpreedApiApiVersionCallTokenDownloadHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token/federation',
    putOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token/federation',
    postOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token/federation',
    deleteOcsV2PhpAppsSpreedApiApiVersionCallTokenFederationHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token/ring/:attendeeId',
    postOcsV2PhpAppsSpreedApiApiVersionCallTokenRingAttendeeIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token/dialout/:attendeeId',
    postOcsV2PhpAppsSpreedApiApiVersionCallTokenDialoutAttendeeIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token/notification-state',
    getOcsV2PhpAppsSpreedApiApiVersionCallTokenNotificationStateHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token',
    getOcsV2PhpAppsSpreedApiApiVersionChatTokenHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token',
    postOcsV2PhpAppsSpreedApiApiVersionChatTokenHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token',
    deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/schedule',
    getOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/schedule',
    postOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/schedule/:messageId',
    postOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/schedule/:messageId',
    deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/share',
    getOcsV2PhpAppsSpreedApiApiVersionChatTokenShareHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/share',
    postOcsV2PhpAppsSpreedApiApiVersionChatTokenShareHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/summarize',
    postOcsV2PhpAppsSpreedApiApiVersionChatTokenSummarizeHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId/context',
    getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdContextHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId',
    putOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId',
    deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId/reminder',
    getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId/reminder',
    postOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId/reminder',
    deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminderHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/upcoming-reminders',
    getOcsV2PhpAppsSpreedApiApiVersionChatUpcomingRemindersHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/read',
    postOcsV2PhpAppsSpreedApiApiVersionChatTokenReadHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/read',
    deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenReadHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/share/overview',
    getOcsV2PhpAppsSpreedApiApiVersionChatTokenShareOverviewHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId/pin',
    postOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId/pin',
    deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId/pin/self',
    deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinSelfHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/mentions',
    getOcsV2PhpAppsSpreedApiApiVersionChatTokenMentionsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/attachment/folder',
    postOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachmentFolderHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/attachment',
    postOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachmentHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/tags',
    getOcsV2PhpAppsSpreedApiApiVersionTagsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/tags',
    postOcsV2PhpAppsSpreedApiApiVersionTagsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/tags/:tagId',
    putOcsV2PhpAppsSpreedApiApiVersionTagsTagIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/tags/:tagId',
    deleteOcsV2PhpAppsSpreedApiApiVersionTagsTagIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/tags/reorder',
    putOcsV2PhpAppsSpreedApiApiVersionTagsReorderHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/tags/:tagId/collapsed',
    putOcsV2PhpAppsSpreedApiApiVersionTagsTagIdCollapsedHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/file/:fileId',
    getOcsV2PhpAppsSpreedApiApiVersionFileFileIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/publicshare/:shareToken',
    getOcsV2PhpAppsSpreedApiApiVersionPublicshareShareTokenHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/guest/:token/name',
    postOcsV2PhpAppsSpreedApiApiVersionGuestTokenNameHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/live-transcription/:token',
    postOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/live-transcription/:token',
    deleteOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/live-transcription/languages',
    getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionLanguagesHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/live-transcription/translation-languages',
    getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTranslationLanguagesHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/live-transcription/:token/language',
    postOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenLanguageHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/live-transcription/:token/target-language',
    postOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenTargetLanguageHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account',
    getOcsV2PhpAppsSpreedApiApiVersionMatrixAccountHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account',
    putOcsV2PhpAppsSpreedApiApiVersionMatrixAccountHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account',
    postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account',
    deleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccountHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account/check',
    postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountCheckHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account/verification',
    getOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account/verification',
    putOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account/verification',
    postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account/verification',
    deleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerificationHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account/backup',
    postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountBackupHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/directory/rooms',
    getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryRoomsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/directory/users',
    getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryUsersHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/invite/:id',
    postOcsV2PhpAppsSpreedApiApiVersionMatrixInviteIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/invite/:id',
    deleteOcsV2PhpAppsSpreedApiApiVersionMatrixInviteIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/room',
    postOcsV2PhpAppsSpreedApiApiVersionMatrixRoomHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/room/join',
    postOcsV2PhpAppsSpreedApiApiVersionMatrixRoomJoinHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bridge/:token',
    getOcsV2PhpAppsSpreedApiApiVersionBridgeTokenHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bridge/:token',
    putOcsV2PhpAppsSpreedApiApiVersionBridgeTokenHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bridge/:token',
    deleteOcsV2PhpAppsSpreedApiApiVersionBridgeTokenHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bridge/:token/process',
    getOcsV2PhpAppsSpreedApiApiVersionBridgeTokenProcessHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/poll/:token',
    postOcsV2PhpAppsSpreedApiApiVersionPollTokenHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/poll/:token/draft/:pollId',
    postOcsV2PhpAppsSpreedApiApiVersionPollTokenDraftPollIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/poll/:token/drafts',
    getOcsV2PhpAppsSpreedApiApiVersionPollTokenDraftsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/poll/:token/:pollId',
    getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/poll/:token/:pollId',
    postOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/poll/:token/:pollId',
    deleteOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/poll/:token/:pollId/export/:format',
    getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdExportFormatHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/presets/room',
    getOcsV2PhpAppsSpreedApiApiVersionPresetsRoomHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/publicshareauth',
    postOcsV2PhpAppsSpreedApiApiVersionPublicshareauthHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/reaction/:token/:messageId',
    getOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/reaction/:token/:messageId',
    postOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/reaction/:token/:messageId',
    deleteOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/recording/:token',
    postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/recording/:token',
    deleteOcsV2PhpAppsSpreedApiApiVersionRecordingTokenHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/recording/:token/notification',
    deleteOcsV2PhpAppsSpreedApiApiVersionRecordingTokenNotificationHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/recording/:token/retry',
    postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRetryHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/recording/:token/share-chat',
    postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenShareChatHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room',
    getOcsV2PhpAppsSpreedApiApiVersionRoomHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room',
    postOcsV2PhpAppsSpreedApiApiVersionRoomHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/listed-room',
    getOcsV2PhpAppsSpreedApiApiVersionListedRoomHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/breakout-rooms',
    getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token',
    getOcsV2PhpAppsSpreedApiApiVersionRoomTokenHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token',
    putOcsV2PhpAppsSpreedApiApiVersionRoomTokenHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token',
    deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/note-to-self',
    getOcsV2PhpAppsSpreedApiApiVersionRoomNoteToSelfHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/favorite',
    postOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavoriteHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/favorite',
    deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavoriteHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/notify',
    postOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotifyHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/notify-calls',
    postOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotifyCallsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/description',
    putOcsV2PhpAppsSpreedApiApiVersionRoomTokenDescriptionHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/object',
    deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenObjectHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/participants',
    getOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/participants',
    putOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/participants',
    postOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/breakout-rooms/participants',
    getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsParticipantsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/participants/self',
    deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsSelfHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/attendees',
    deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/public',
    postOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublicHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/public',
    deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublicHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/read-only',
    putOcsV2PhpAppsSpreedApiApiVersionRoomTokenReadOnlyHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/listable',
    putOcsV2PhpAppsSpreedApiApiVersionRoomTokenListableHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/mention-permissions',
    putOcsV2PhpAppsSpreedApiApiVersionRoomTokenMentionPermissionsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/password',
    putOcsV2PhpAppsSpreedApiApiVersionRoomTokenPasswordHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/archive',
    postOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchiveHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/archive',
    deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchiveHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/preserve',
    postOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserveHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/preserve',
    deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserveHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/tags',
    postOcsV2PhpAppsSpreedApiApiVersionRoomTokenTagsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/important',
    postOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportantHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/important',
    deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportantHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/sensitive',
    postOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitiveHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/sensitive',
    deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitiveHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/participants/active',
    postOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActiveHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/participants/active',
    deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActiveHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/participants/state',
    putOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsStateHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/moderators',
    postOcsV2PhpAppsSpreedApiApiVersionRoomTokenModeratorsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/moderators',
    deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenModeratorsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/permissions/:mode',
    putOcsV2PhpAppsSpreedApiApiVersionRoomTokenPermissionsModeHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/attendees/permissions',
    putOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissionsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/attendees/permissions/all',
    putOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissionsAllHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/webinar/lobby',
    putOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarLobbyHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/webinar/sip',
    putOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarSipHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/recording-consent',
    putOcsV2PhpAppsSpreedApiApiVersionRoomTokenRecordingConsentHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/participants/resend-invitations',
    postOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsResendInvitationsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/message-expiration',
    postOcsV2PhpAppsSpreedApiApiVersionRoomTokenMessageExpirationHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/import-emails',
    postOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportEmailsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/capabilities',
    getOcsV2PhpAppsSpreedApiApiVersionRoomTokenCapabilitiesHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/meeting',
    postOcsV2PhpAppsSpreedApiApiVersionRoomTokenMeetingHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/mute',
    postOcsV2PhpAppsSpreedApiApiVersionRoomTokenMuteHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/mute',
    deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenMuteHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/settings/user',
    postOcsV2PhpAppsSpreedApiApiVersionSettingsUserHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/signaling/settings',
    getOcsV2PhpAppsSpreedApiApiVersionSignalingSettingsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/signaling/:token',
    getOcsV2PhpAppsSpreedApiApiVersionSignalingTokenHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/signaling/:token',
    postOcsV2PhpAppsSpreedApiApiVersionSignalingTokenHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/temp-user-avatar',
    postOcsV2PhpAppsSpreedTempUserAvatarHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/temp-user-avatar',
    deleteOcsV2PhpAppsSpreedTempUserAvatarHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/threads/recent',
    getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsRecentHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/subscribed-threads',
    getOcsV2PhpAppsSpreedApiApiVersionChatSubscribedThreadsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/threads/:threadId',
    getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/threads/:threadId',
    putOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/threads/:messageId/notify',
    postOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsMessageIdNotifyHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/proxy/new/user-avatar/:size',
    getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/proxy/new/user-avatar/:size/dark',
    getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeDarkHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/proxy/:token/user-avatar/:size',
    getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/proxy/:token/user-avatar/:size/dark',
    getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeDarkHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/federation/invitation/:id',
    postOcsV2PhpAppsSpreedApiApiVersionFederationInvitationIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/federation/invitation/:id',
    deleteOcsV2PhpAppsSpreedApiApiVersionFederationInvitationIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/federation/invitation',
    getOcsV2PhpAppsSpreedApiApiVersionFederationInvitationHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/federation/active',
    postOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActiveHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/federation/active',
    deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActiveHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bot/:token/message',
    postOcsV2PhpAppsSpreedApiApiVersionBotTokenMessageHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bot/:token/reaction/:messageId',
    postOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bot/:token/reaction/:messageId',
    deleteOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bot/ask-features',
    postOcsV2PhpAppsSpreedApiApiVersionBotAskFeaturesHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bot/admin',
    getOcsV2PhpAppsSpreedApiApiVersionBotAdminHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/certificate/expiration',
    getOcsV2PhpAppsSpreedApiApiVersionCertificateExpirationHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/hostedsignalingserver/requesttrial',
    postOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverRequesttrialHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/hostedsignalingserver/delete',
    deleteOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverDeleteHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/admin/homeserver',
    getOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/admin/homeserver',
    postOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/admin/homeserver/:id',
    putOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/admin/homeserver/:id',
    deleteOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/admin/homeserver/:id/test',
    postOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdTestHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bridge/version',
    getOcsV2PhpAppsSpreedApiApiVersionBridgeVersionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bridge',
    deleteOcsV2PhpAppsSpreedApiApiVersionBridgeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/recording/welcome/:serverId',
    getOcsV2PhpAppsSpreedApiApiVersionRecordingWelcomeServerIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/settings/sip',
    postOcsV2PhpAppsSpreedApiApiVersionSettingsSipHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/signaling/welcome/:serverId',
    getOcsV2PhpAppsSpreedApiApiVersionSignalingWelcomeServerIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/recording/backend',
    postOcsV2PhpAppsSpreedApiApiVersionRecordingBackendHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/recording/:token/request-upload',
    postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRequestUploadHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/recording/:token/store',
    postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenStoreHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/pin/:pin',
    getOcsV2PhpAppsSpreedApiApiVersionRoomTokenPinPinHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/verify-dialin',
    postOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialinHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/direct-dial-in',
    postOcsV2PhpAppsSpreedApiApiVersionRoomDirectDialInHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/verify-dialout',
    postOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialoutHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/open-dial-in',
    postOcsV2PhpAppsSpreedApiApiVersionRoomTokenOpenDialInHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/rejected-dialout',
    deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenRejectedDialoutHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/signaling/backend',
    postOcsV2PhpAppsSpreedApiApiVersionSignalingBackendHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
