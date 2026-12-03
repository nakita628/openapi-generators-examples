import { Hono } from 'hono'
import {
  postUsersSetpasswordHandler,
  getUsersTotpHandler,
  postUsersTotpSetupHandler,
  postUsersTotpEnableHandler,
  postUsersTotpRecoveryCodesHandler,
  postUsersTotpDisableHandler,
  postUsersTotpResetUserHandler,
  getUsersTotpEnabledHandler,
  postUsersSetPasswordOfUserHandler,
  postUsersSetLoginTypeUserHandler,
  postUsersCreateHandler,
  postUsersUpdateEmailHandler,
  getUsersUsernameInfoEmailHandler,
  postUsersRenameEmailHandler,
  postUsersChangeEmailEmailHandler,
  deleteUsersDeleteEmailHandler,
  postUsersOverwriteHandler,
  getUsersExportHandler,
  getUsersExtJwtTokensHandler,
  getUsersGuestsHandler,
  postUsersOnboardingHandler,
  getUsersOffboardPreviewEmailHandler,
  postUsersOffboardEmailHandler,
  getUsersEmailHandler,
  getUsersRefreshTokenHandler,
  getUsersTutorialProgressHandler,
  postUsersTutorialProgressHandler,
  postUsersLeaveInstanceHandler,
  getUsersUsageHandler,
  getUsersAllRunnablesHandler,
  getUsersWhoamiHandler,
  getUsersListInvitesHandler,
  postUsersAcceptInviteHandler,
  postUsersDeclineInviteHandler,
  getUsersExistsEmailHandler,
  getUsersListAsSuperAdminHandler,
  postUsersTokensCreateHandler,
  postUsersTokensImpersonateHandler,
  postUsersLoginLinksHandler,
  getUsersCloudTrialOfferHandler,
  postUsersCloudTrialOfferHandler,
  postUsersCloudTrialOfferGoHandler,
  getUsersOnboardingProfileHandler,
  postUsersOnboardingProfileHandler,
  deleteUsersTokensDeleteTokenPrefixHandler,
  postUsersTokensUpdateScopesTokenPrefixHandler,
  postUsersTokensUpdateLimitsTokenPrefixHandler,
  postUsersTokensUpdateLabelTokenPrefixHandler,
  getUsersTokensListHandler,
  getUsersTokensRiskCountsHandler,
  getUsersTokensRiskCountsAsSuperAdminHandler,
  getUsersTokensListAsSuperAdminHandler,
  deleteUsersTokensDeleteAsSuperAdminEmailTokenPrefixHandler,
} from '../routes'

export const usersHandler = new Hono()
  .post(
    '/users/setpassword',
    postUsersSetpasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/totp',
    getUsersTotpHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/totp/setup',
    postUsersTotpSetupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/totp/enable',
    postUsersTotpEnableHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/totp/recovery_codes',
    postUsersTotpRecoveryCodesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/totp/disable',
    postUsersTotpDisableHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/totp/reset/:user',
    postUsersTotpResetUserHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/totp/enabled',
    getUsersTotpEnabledHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/set_password_of/:user',
    postUsersSetPasswordOfUserHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/set_login_type/:user',
    postUsersSetLoginTypeUserHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/create',
    postUsersCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/update/:email',
    postUsersUpdateEmailHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/username_info/:email',
    getUsersUsernameInfoEmailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/rename/:email',
    postUsersRenameEmailHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/change_email/:email',
    postUsersChangeEmailEmailHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/delete/:email',
    deleteUsersDeleteEmailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/overwrite',
    postUsersOverwriteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/export',
    getUsersExportHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/ext_jwt_tokens',
    getUsersExtJwtTokensHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/guests',
    getUsersGuestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/onboarding',
    postUsersOnboardingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/offboard_preview/:email',
    getUsersOffboardPreviewEmailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/offboard/:email',
    postUsersOffboardEmailHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/email',
    getUsersEmailHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/refresh_token',
    getUsersRefreshTokenHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/tutorial_progress',
    getUsersTutorialProgressHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/tutorial_progress',
    postUsersTutorialProgressHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/leave_instance',
    postUsersLeaveInstanceHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/usage',
    getUsersUsageHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/all_runnables',
    getUsersAllRunnablesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/whoami',
    getUsersWhoamiHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/list_invites',
    getUsersListInvitesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/accept_invite',
    postUsersAcceptInviteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/decline_invite',
    postUsersDeclineInviteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/exists/:email',
    getUsersExistsEmailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/list_as_super_admin',
    getUsersListAsSuperAdminHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/tokens/create',
    postUsersTokensCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/tokens/impersonate',
    postUsersTokensImpersonateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/login_links',
    postUsersLoginLinksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/cloud_trial_offer',
    getUsersCloudTrialOfferHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/cloud_trial_offer',
    postUsersCloudTrialOfferHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/cloud_trial_offer/go',
    postUsersCloudTrialOfferGoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/onboarding_profile',
    getUsersOnboardingProfileHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/onboarding_profile',
    postUsersOnboardingProfileHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/tokens/delete/:token_prefix',
    deleteUsersTokensDeleteTokenPrefixHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/tokens/update_scopes/:token_prefix',
    postUsersTokensUpdateScopesTokenPrefixHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/tokens/update_limits/:token_prefix',
    postUsersTokensUpdateLimitsTokenPrefixHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/tokens/update_label/:token_prefix',
    postUsersTokensUpdateLabelTokenPrefixHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/tokens/list',
    getUsersTokensListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/tokens/risk_counts',
    getUsersTokensRiskCountsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/tokens/risk_counts_as_super_admin',
    getUsersTokensRiskCountsAsSuperAdminHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/tokens/list_as_super_admin',
    getUsersTokensListAsSuperAdminHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/tokens/delete_as_super_admin/:email/:token_prefix',
    deleteUsersTokensDeleteAsSuperAdminEmailTokenPrefixHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
