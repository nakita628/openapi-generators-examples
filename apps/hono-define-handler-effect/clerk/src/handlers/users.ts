import { Hono } from 'hono'
import {
  putUsersUserIdEmailAddressHandler,
  putUsersUserIdPhoneNumberHandler,
  getUsersHandler,
  postUsersHandler,
  getUsersCountHandler,
  getUsersUserIdHandler,
  deleteUsersUserIdHandler,
  patchUsersUserIdHandler,
  postUsersUserIdBanHandler,
  postUsersUserIdUnbanHandler,
  postUsersBanHandler,
  postUsersUnbanHandler,
  postUsersUserIdLockHandler,
  postUsersUserIdUnlockHandler,
  postUsersUserIdMergeHandler,
  postUsersUserIdProfileImageHandler,
  deleteUsersUserIdProfileImageHandler,
  putUsersUserIdMetadataHandler,
  patchUsersUserIdMetadataHandler,
  getUsersUserIdBillingSubscriptionHandler,
  getUsersUserIdBillingCreditsHandler,
  postUsersUserIdBillingCreditsHandler,
  getUsersUserIdOauthAccessTokensProviderHandler,
  getUsersUserIdOrganizationMembershipsHandler,
  getUsersUserIdOrganizationInvitationsHandler,
  postUsersUserIdRemovePasswordHandler,
  postUsersUserIdVerifyPasswordHandler,
  postUsersUserIdVerifyTotpHandler,
  deleteUsersUserIdMfaHandler,
  deleteUsersUserIdBackupCodeHandler,
  deleteUsersUserIdPasskeysPasskeyIdentificationIdHandler,
  getUsersUserIdTrustedDevicesHandler,
  deleteUsersUserIdTrustedDevicesTrustedDeviceIdHandler,
  deleteUsersUserIdWeb3WalletsWeb3WalletIdentificationIdHandler,
  deleteUsersUserIdTotpHandler,
  deleteUsersUserIdExternalAccountsExternalAccountIdHandler,
} from '../routes'

export const usersHandler = new Hono()
  .put(
    '/users/:user_id/email_address',
    putUsersUserIdEmailAddressHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:user_id/phone_number',
    putUsersUserIdPhoneNumberHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users',
    getUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users',
    postUsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/count',
    getUsersCountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id',
    getUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:user_id',
    deleteUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:user_id',
    patchUsersUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:user_id/ban',
    postUsersUserIdBanHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:user_id/unban',
    postUsersUserIdUnbanHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/ban',
    postUsersBanHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/unban',
    postUsersUnbanHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:user_id/lock',
    postUsersUserIdLockHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:user_id/unlock',
    postUsersUserIdUnlockHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:user_id/merge',
    postUsersUserIdMergeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:user_id/profile_image',
    postUsersUserIdProfileImageHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:user_id/profile_image',
    deleteUsersUserIdProfileImageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:user_id/metadata',
    putUsersUserIdMetadataHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:user_id/metadata',
    patchUsersUserIdMetadataHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/billing/subscription',
    getUsersUserIdBillingSubscriptionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/billing/credits',
    getUsersUserIdBillingCreditsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:user_id/billing/credits',
    postUsersUserIdBillingCreditsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/oauth_access_tokens/:provider',
    getUsersUserIdOauthAccessTokensProviderHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/organization_memberships',
    getUsersUserIdOrganizationMembershipsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/organization_invitations',
    getUsersUserIdOrganizationInvitationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:user_id/remove_password',
    postUsersUserIdRemovePasswordHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:user_id/verify_password',
    postUsersUserIdVerifyPasswordHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:user_id/verify_totp',
    postUsersUserIdVerifyTotpHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:user_id/mfa',
    deleteUsersUserIdMfaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:user_id/backup_code',
    deleteUsersUserIdBackupCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:user_id/passkeys/:passkey_identification_id',
    deleteUsersUserIdPasskeysPasskeyIdentificationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/trusted_devices',
    getUsersUserIdTrustedDevicesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:user_id/trusted_devices/:trusted_device_id',
    deleteUsersUserIdTrustedDevicesTrustedDeviceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:user_id/web3_wallets/:web3_wallet_identification_id',
    deleteUsersUserIdWeb3WalletsWeb3WalletIdentificationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:user_id/totp',
    deleteUsersUserIdTotpHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:user_id/external_accounts/:external_account_id',
    deleteUsersUserIdExternalAccountsExternalAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
