import { Hono } from 'hono'
import {
  getV2CurrenciesHandler,
  getV2FundingAccountsHandler,
  postV2FundingAccountsHandler,
  getV2FundingAccountsFundingAccountIdHandler,
  getV2PayorsPayorIdHandler,
  getV2SourceAccountsHandler,
  getV2SourceAccountsSourceAccountIdHandler,
  postV2SourceAccountsSourceAccountIdFundingRequestHandler,
  postV2SourceAccountsSourceAccountIdTransfersHandler,
  getV2SupportedCountriesHandler,
  getV2UsersHandler,
  postV2UsersInviteHandler,
  postV2UsersRegistrationSmsHandler,
  getV2UsersSelfHandler,
  postV2UsersSelfMfaUnregisterHandler,
  postV2UsersSelfPasswordHandler,
  postV2UsersSelfPasswordValidateHandler,
  postV2UsersSelfUserDetailsUpdateHandler,
  getV2UsersUserIdHandler,
  deleteV2UsersUserIdHandler,
  postV2UsersUserIdDisableHandler,
  postV2UsersUserIdEnableHandler,
  postV2UsersUserIdMfaUnregisterHandler,
  postV2UsersUserIdRoleUpdateHandler,
  postV2UsersUserIdTokensHandler,
  postV2UsersUserIdUnlockHandler,
  postV2UsersUserIdUserDetailsUpdateHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/currencies',
    getV2CurrenciesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/fundingAccounts',
    getV2FundingAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/fundingAccounts',
    postV2FundingAccountsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/fundingAccounts/:fundingAccountId',
    getV2FundingAccountsFundingAccountIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/payors/:payorId',
    getV2PayorsPayorIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/sourceAccounts',
    getV2SourceAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/sourceAccounts/:sourceAccountId',
    getV2SourceAccountsSourceAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/sourceAccounts/:sourceAccountId/fundingRequest',
    postV2SourceAccountsSourceAccountIdFundingRequestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/sourceAccounts/:sourceAccountId/transfers',
    postV2SourceAccountsSourceAccountIdTransfersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/supportedCountries',
    getV2SupportedCountriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/users',
    getV2UsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/users/invite',
    postV2UsersInviteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/users/registration/sms',
    postV2UsersRegistrationSmsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/users/self',
    getV2UsersSelfHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/users/self/mfa/unregister',
    postV2UsersSelfMfaUnregisterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/users/self/password',
    postV2UsersSelfPasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/users/self/password/validate',
    postV2UsersSelfPasswordValidateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/users/self/userDetailsUpdate',
    postV2UsersSelfUserDetailsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/users/:userId',
    getV2UsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/users/:userId',
    deleteV2UsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/users/:userId/disable',
    postV2UsersUserIdDisableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/users/:userId/enable',
    postV2UsersUserIdEnableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/users/:userId/mfa/unregister',
    postV2UsersUserIdMfaUnregisterHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/users/:userId/roleUpdate',
    postV2UsersUserIdRoleUpdateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/users/:userId/tokens',
    postV2UsersUserIdTokensHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/users/:userId/unlock',
    postV2UsersUserIdUnlockHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/users/:userId/userDetailsUpdate',
    postV2UsersUserIdUserDetailsUpdateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
