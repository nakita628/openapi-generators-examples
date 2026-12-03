import { Hono } from 'hono'
import {
  getApiV1SettingsPublicHandler,
  getApiV1SettingsOauthHandler,
  getApiV1SettingsHandler,
  postApiV1SettingsHandler,
  postApiV1SettingsAddCustomOAuthHandler,
  postApiV1SettingsRemoveCustomOAuthHandler,
  postApiV1SettingsRefreshOAuthServicesHandler,
  getApiV1SettingsIdHandler,
  postApiV1SettingsIdHandler,
  getApiV1SetupWizardParametersHandler,
  getApiV1ServiceConfigurationsHandler,
  postApiV1CloudConnectWorkspaceHandler,
  postApiV1CloudManualRegisterHandler,
  getApiV1CloudRegistrationStatusHandler,
  getApiV1CloudWorkspaceRegisterDataHandler,
  postApiV1DnsResolveTxtHandler,
  postApiV1DnsResolveSrvHandler,
  getApiV1E2eFetchMyKeysHandler,
  getApiV1E2eGetUsersOfRoomWithoutKeyHandler,
  postApiV1E2eSetRoomKeyIDHandler,
  postApiV1E2eSetUserPublicAndPrivateKeysHandler,
  postApiV1E2eUpdateGroupKeyHandler,
  postApiV1E2eRequestSubscriptionKeysHandler,
  postApiV1E2eAcceptSuggestedGroupKeyHandler,
  postApiV1E2eRejectSuggestedGroupKeyHandler,
  getApiV1E2eFetchUsersWaitingForGroupKeyHandler,
  postApiV1E2eProvideUsersSuggestedGroupKeysHandler,
  postApiV1E2eResetRoomKeyHandler,
  postApiV1UploadImportFileHandler,
  postApiV1DownloadPublicImportFileHandler,
  postApiV1StartImportHandler,
  getApiV1GetImportFileDataHandler,
  getApiV1GetImportProgressHandler,
  getApiV1GetLatestImportOperationsHandler,
  postApiV1DownloadPendingFilesHandler,
  postApiV1DownloadPendingAvatarsHandler,
  getApiV1GetCurrentImportOperationHandler,
  getApiV1ImportersListHandler,
  postApiV1ImportNewHandler,
  postApiV1ImportAddUsersHandler,
  postApiV1ImportRunHandler,
  getApiV1ImportStatusHandler,
  postApiV1ImportClearHandler,
  getApiV1InstancesGetHandler,
  getApiV1ModerationReportsByUsersHandler,
  getApiV1ModerationUserReportedMessagesHandler,
  getApiV1ModerationReportsHandler,
  getApiV1ModerationReportInfoHandler,
  postApiV1ModerationDismissReportsHandler,
  postApiV1ModerationUserDeleteReportedMessagesHandler,
  postApiV1ModerationDismissUserReportsHandler,
  getApiV1ModerationUserReportsByUserIdHandler,
  getApiV1ModerationUserReportsHandler,
  getApiV1SessionsListHandler,
  getApiV1SessionsListAllHandler,
  getApiV1SessionsInfoHandler,
  getApiV1SessionsInfoAdminHandler,
  postApiV1SessionsLogoutMeHandler,
  postApiV1SessionsLogoutHandler,
  getApiV1PwGetPolicyHandler,
  getApiV1VideoConferenceCapabilitiesHandler,
  getApiV1VideoConferenceListHandler,
  getApiV1VideoConferenceInfoHandler,
  getApiV1VideoConferenceProvidersHandler,
  postApiV1VideoConferenceStartHandler,
  postApiV1VideoConferenceJoinHandler,
  postApiV1VideoConferenceCancelHandler,
  postApiV1VideoConferenceDeclineHandler,
  postApiV1VideoConferenceLeaveHandler,
  postApiV1VideoConferenceHeartbeatHandler,
  postApiV1VideoConferenceRingHandler,
  postApiV1VideoConferenceAddParticipantsHandler,
  postApiV1VideoConferenceRenameHandler,
  postApiV1VideoConferenceShareChatHandler,
  getApiV1VideoConferenceJoinableHandler,
  getApiV1MediaCallsStateHandler,
  getApiV1MediaCallsInfoHandler,
  getApiV1AuditAuditionsHandler,
  postApiV1AuditMessagesHandler,
  postApiV1AuditOmnichannelMessagesHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/settings.public',
    getApiV1SettingsPublicHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/settings.oauth',
    getApiV1SettingsOauthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/settings',
    getApiV1SettingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/settings',
    postApiV1SettingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/settings.addCustomOAuth',
    postApiV1SettingsAddCustomOAuthHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/settings.removeCustomOAuth',
    postApiV1SettingsRemoveCustomOAuthHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/settings.refreshOAuthServices',
    postApiV1SettingsRefreshOAuthServicesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/settings/:_id',
    getApiV1SettingsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/settings/:_id',
    postApiV1SettingsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/setupWizard.parameters',
    getApiV1SetupWizardParametersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/service.configurations',
    getApiV1ServiceConfigurationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/cloud.connectWorkspace',
    postApiV1CloudConnectWorkspaceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/cloud.manualRegister',
    postApiV1CloudManualRegisterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/cloud.registrationStatus',
    getApiV1CloudRegistrationStatusHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/cloud.workspaceRegisterData',
    getApiV1CloudWorkspaceRegisterDataHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/dns.resolve.txt',
    postApiV1DnsResolveTxtHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/dns.resolve.srv',
    postApiV1DnsResolveSrvHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/e2e.fetchMyKeys',
    getApiV1E2eFetchMyKeysHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/e2e.getUsersOfRoomWithoutKey',
    getApiV1E2eGetUsersOfRoomWithoutKeyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/e2e.setRoomKeyID',
    postApiV1E2eSetRoomKeyIDHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/e2e.setUserPublicAndPrivateKeys',
    postApiV1E2eSetUserPublicAndPrivateKeysHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/e2e.updateGroupKey',
    postApiV1E2eUpdateGroupKeyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/e2e.requestSubscriptionKeys',
    postApiV1E2eRequestSubscriptionKeysHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/e2e.acceptSuggestedGroupKey',
    postApiV1E2eAcceptSuggestedGroupKeyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/e2e.rejectSuggestedGroupKey',
    postApiV1E2eRejectSuggestedGroupKeyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/e2e.fetchUsersWaitingForGroupKey',
    getApiV1E2eFetchUsersWaitingForGroupKeyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/e2e.provideUsersSuggestedGroupKeys',
    postApiV1E2eProvideUsersSuggestedGroupKeysHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/e2e.resetRoomKey',
    postApiV1E2eResetRoomKeyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/uploadImportFile',
    postApiV1UploadImportFileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/downloadPublicImportFile',
    postApiV1DownloadPublicImportFileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/startImport',
    postApiV1StartImportHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/getImportFileData',
    getApiV1GetImportFileDataHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/getImportProgress',
    getApiV1GetImportProgressHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/getLatestImportOperations',
    getApiV1GetLatestImportOperationsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/downloadPendingFiles',
    postApiV1DownloadPendingFilesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/downloadPendingAvatars',
    postApiV1DownloadPendingAvatarsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/getCurrentImportOperation',
    getApiV1GetCurrentImportOperationHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/importers.list',
    getApiV1ImportersListHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/import.new',
    postApiV1ImportNewHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/import.addUsers',
    postApiV1ImportAddUsersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/import.run',
    postApiV1ImportRunHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/import.status',
    getApiV1ImportStatusHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/import.clear',
    postApiV1ImportClearHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/instances.get',
    getApiV1InstancesGetHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/moderation.reportsByUsers',
    getApiV1ModerationReportsByUsersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/moderation.user.reportedMessages',
    getApiV1ModerationUserReportedMessagesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/moderation.reports',
    getApiV1ModerationReportsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/moderation.reportInfo',
    getApiV1ModerationReportInfoHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/moderation.dismissReports',
    postApiV1ModerationDismissReportsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/moderation.user.deleteReportedMessages',
    postApiV1ModerationUserDeleteReportedMessagesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/moderation.dismissUserReports',
    postApiV1ModerationDismissUserReportsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/moderation.user.reportsByUserId',
    getApiV1ModerationUserReportsByUserIdHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/moderation.userReports',
    getApiV1ModerationUserReportsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sessions/list',
    getApiV1SessionsListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sessions/list.all',
    getApiV1SessionsListAllHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sessions/info',
    getApiV1SessionsInfoHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sessions/info.admin',
    getApiV1SessionsInfoAdminHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sessions/logout.me',
    postApiV1SessionsLogoutMeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sessions/logout',
    postApiV1SessionsLogoutHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/pw.getPolicy',
    getApiV1PwGetPolicyHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/video-conference.capabilities',
    getApiV1VideoConferenceCapabilitiesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/video-conference.list',
    getApiV1VideoConferenceListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/video-conference.info',
    getApiV1VideoConferenceInfoHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/video-conference.providers',
    getApiV1VideoConferenceProvidersHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/video-conference.start',
    postApiV1VideoConferenceStartHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/video-conference.join',
    postApiV1VideoConferenceJoinHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/video-conference.cancel',
    postApiV1VideoConferenceCancelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/video-conference.decline',
    postApiV1VideoConferenceDeclineHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/video-conference.leave',
    postApiV1VideoConferenceLeaveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/video-conference.heartbeat',
    postApiV1VideoConferenceHeartbeatHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/video-conference.ring',
    postApiV1VideoConferenceRingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/video-conference.add-participants',
    postApiV1VideoConferenceAddParticipantsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/video-conference.rename',
    postApiV1VideoConferenceRenameHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/video-conference.share-chat',
    postApiV1VideoConferenceShareChatHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/video-conference.joinable',
    getApiV1VideoConferenceJoinableHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/media-calls.state',
    getApiV1MediaCallsStateHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/media-calls.info',
    getApiV1MediaCallsInfoHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/audit.auditions',
    getApiV1AuditAuditionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/audit.messages',
    postApiV1AuditMessagesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/audit.omnichannelMessages',
    postApiV1AuditOmnichannelMessagesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
