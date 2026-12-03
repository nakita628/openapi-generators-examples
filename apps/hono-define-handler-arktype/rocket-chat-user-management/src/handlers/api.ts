import { Hono } from 'hono'
import {
  getApiV1PermissionsListAllHandler,
  postApiV1PermissionsUpdateHandler,
  postApiV1PermissionsAddRoleHandler,
  postApiV1PermissionsRemoveRoleHandler,
  postApiV1RolesCreateHandler,
  postApiV1RolesUpdateHandler,
  postApiV1RolesAddUserToRoleHandler,
  getApiV1RolesGetUsersInRoleHandler,
  getApiV1RolesListHandler,
  getApiV1RolesSyncHandler,
  postApiV1RolesDeleteHandler,
  postApiV1RolesRemoveUserFromRoleHandler,
  getApiV1RolesGetUsersInPublicRolesHandler,
  postApiV1UsersCreateHandler,
  postApiV1UsersRegisterHandler,
  postApiV1UsersUpdateHandler,
  postApiV1UsersUpdateOwnBasicInfoHandler,
  getApiV1UsersInfoHandler,
  getApiV1UsersListHandler,
  postApiV1UsersSetAvatarHandler,
  getApiV1UsersGetAvatarHandler,
  postApiV1UsersResetAvatarHandler,
  postApiV1UsersSetStatusHandler,
  getApiV1UsersGetStatusHandler,
  postApiV1UsersSetActiveStatusHandler,
  postApiV1UsersDeactivateIdleHandler,
  getApiV1UsersGetPresenceHandler,
  getApiV1UsersPresenceHandler,
  postApiV1UsersDeleteHandler,
  postApiV1UsersDeleteOwnAccountHandler,
  postApiV1UsersCreateTokenHandler,
  getApiV1UsersGetPreferencesHandler,
  postApiV1UsersSetPreferencesHandler,
  postApiV1UsersForgotPasswordHandler,
  getApiV1UsersGetUsernameSuggestionHandler,
  getApiV1UsersGetAvatarSuggestionHandler,
  getApiV1UsersCheckUsernameAvailabilityHandler,
  postApiV1UsersGeneratePersonalAccessTokenHandler,
  postApiV1UsersRegeneratePersonalAccessTokenHandler,
  getApiV1UsersGetPersonalAccessTokensHandler,
  postApiV1UsersRemovePersonalAccessTokenHandler,
  getApiV1UsersRequestDataDownloadHandler,
  postApiV1UsersLogoutOtherClientsHandler,
  getApiV1UsersAutocompleteHandler,
  postApiV1UsersRemoveOtherTokensHandler,
  postApiV1UsersResetE2EKeyHandler,
  postApiV1UsersResetTOTPHandler,
  getApiV1UsersListTeamsHandler,
  postApiV1ModerationReportUserHandler,
  postApiV1UsersLogoutHandler,
  postApiV1LdapSyncNowHandler,
  postApiV1LdapTestConnectionHandler,
  postApiV1LdapTestSearchHandler,
  getApiV1AvatarSubjectHandler,
  postApiV1UsersSendWelcomeEmailHandler,
  postApiV1SendInvitationEmailHandler,
  postApiV1UsersSendConfirmationEmailHandler,
  postApiV1UsersVerifyEmailHandler,
  getApiV1UsersListByStatusHandler,
  postApiV1SamlParseMetadataHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/permissions.listAll',
    getApiV1PermissionsListAllHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/permissions.update',
    postApiV1PermissionsUpdateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/permissions.addRole',
    postApiV1PermissionsAddRoleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/permissions.removeRole',
    postApiV1PermissionsRemoveRoleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/roles.create',
    postApiV1RolesCreateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/roles.update',
    postApiV1RolesUpdateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/roles.addUserToRole',
    postApiV1RolesAddUserToRoleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/roles.getUsersInRole',
    getApiV1RolesGetUsersInRoleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/roles.list',
    getApiV1RolesListHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/roles.sync',
    getApiV1RolesSyncHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/roles.delete',
    postApiV1RolesDeleteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/roles.removeUserFromRole',
    postApiV1RolesRemoveUserFromRoleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/roles.getUsersInPublicRoles',
    getApiV1RolesGetUsersInPublicRolesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users.create',
    postApiV1UsersCreateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users.register',
    postApiV1UsersRegisterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users.update',
    postApiV1UsersUpdateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users.updateOwnBasicInfo',
    postApiV1UsersUpdateOwnBasicInfoHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users.info',
    getApiV1UsersInfoHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users.list',
    getApiV1UsersListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users.setAvatar',
    postApiV1UsersSetAvatarHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users.getAvatar',
    getApiV1UsersGetAvatarHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users.resetAvatar',
    postApiV1UsersResetAvatarHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users.setStatus',
    postApiV1UsersSetStatusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users.getStatus',
    getApiV1UsersGetStatusHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users.setActiveStatus',
    postApiV1UsersSetActiveStatusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users.deactivateIdle',
    postApiV1UsersDeactivateIdleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users.getPresence',
    getApiV1UsersGetPresenceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users.presence',
    getApiV1UsersPresenceHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users.delete',
    postApiV1UsersDeleteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users.deleteOwnAccount',
    postApiV1UsersDeleteOwnAccountHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users.createToken',
    postApiV1UsersCreateTokenHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users.getPreferences',
    getApiV1UsersGetPreferencesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users.setPreferences',
    postApiV1UsersSetPreferencesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users.forgotPassword',
    postApiV1UsersForgotPasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users.getUsernameSuggestion',
    getApiV1UsersGetUsernameSuggestionHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users.getAvatarSuggestion',
    getApiV1UsersGetAvatarSuggestionHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users.checkUsernameAvailability',
    getApiV1UsersCheckUsernameAvailabilityHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users.generatePersonalAccessToken',
    postApiV1UsersGeneratePersonalAccessTokenHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users.regeneratePersonalAccessToken',
    postApiV1UsersRegeneratePersonalAccessTokenHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users.getPersonalAccessTokens',
    getApiV1UsersGetPersonalAccessTokensHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users.removePersonalAccessToken',
    postApiV1UsersRemovePersonalAccessTokenHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users.requestDataDownload',
    getApiV1UsersRequestDataDownloadHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users.logoutOtherClients',
    postApiV1UsersLogoutOtherClientsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users.autocomplete',
    getApiV1UsersAutocompleteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users.removeOtherTokens',
    postApiV1UsersRemoveOtherTokensHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users.resetE2EKey',
    postApiV1UsersResetE2EKeyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users.resetTOTP',
    postApiV1UsersResetTOTPHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users.listTeams',
    getApiV1UsersListTeamsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/moderation.reportUser',
    postApiV1ModerationReportUserHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users.logout',
    postApiV1UsersLogoutHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/ldap.syncNow',
    postApiV1LdapSyncNowHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/ldap.testConnection',
    postApiV1LdapTestConnectionHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/ldap.testSearch',
    postApiV1LdapTestSearchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/avatar/:subject',
    getApiV1AvatarSubjectHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users.sendWelcomeEmail',
    postApiV1UsersSendWelcomeEmailHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sendInvitationEmail',
    postApiV1SendInvitationEmailHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users.sendConfirmationEmail',
    postApiV1UsersSendConfirmationEmailHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users.verifyEmail',
    postApiV1UsersVerifyEmailHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users.listByStatus',
    getApiV1UsersListByStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/saml.parseMetadata',
    postApiV1SamlParseMetadataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
