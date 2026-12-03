import { Hono } from 'hono'
import {
  getAccountsHandler,
  postAccountsHandler,
  getAccountsAccountIdHandler,
  deleteAccountsAccountIdHandler,
  getAccountsAccountIdBillingHandler,
  patchAccountsAccountIdBillingHandler,
  getAccountsAccountIdBillingInvoicesHandler,
  getAccountsAccountIdBillingInvoicesInvoiceIdHandler,
  getAccountsAccountIdLockSettingsHandler,
  patchAccountsAccountIdLockSettingsHandler,
  getAccountsAccountIdManagedDomainsHandler,
  patchAccountsAccountIdOptionsHandler,
  putAccountsAccountIdOwnerHandler,
  patchAccountsAccountIdPhoneSettingsHandler,
  postAccountsAccountIdPhoneSetupHandler,
  postAccountsAccountIdPhoneSipTrunkTrunksHandler,
  patchAccountsAccountIdPhoneSipTrunkTrunksSipTrunkIdHandler,
  getAccountsAccountIdPlansHandler,
  postAccountsAccountIdPlansHandler,
  putAccountsAccountIdPlansAddonsHandler,
  postAccountsAccountIdPlansAddonsHandler,
  patchAccountsAccountIdPlansAddonsStatusHandler,
  putAccountsAccountIdPlansBaseHandler,
  patchAccountsAccountIdPlansBaseStatusHandler,
  getAccountsAccountIdPlansUsageHandler,
  getAccountsAccountIdRecordingsHandler,
  getAccountsAccountIdSettingsHandler,
  patchAccountsAccountIdSettingsHandler,
  postAccountsAccountIdSettingsVirtualBackgroundsHandler,
  deleteAccountsAccountIdSettingsVirtualBackgroundsHandler,
  getAccountsAccountIdSipTrunkCalloutCountriesHandler,
  postAccountsAccountIdSipTrunkCalloutCountriesHandler,
  deleteAccountsAccountIdSipTrunkCalloutCountriesCountryIdHandler,
  getAccountsAccountIdSipTrunkInternalNumbersHandler,
  postAccountsAccountIdSipTrunkInternalNumbersHandler,
  deleteAccountsAccountIdSipTrunkInternalNumbersNumberIdHandler,
  postAccountsAccountIdSipTrunkNumbersHandler,
  deleteAccountsAccountIdSipTrunkNumbersHandler,
  patchAccountsAccountIdSipTrunkSettingsHandler,
  getAccountsAccountIdSipTrunkTrunksHandler,
  postAccountsAccountIdSipTrunkTrunksHandler,
  deleteAccountsAccountIdSipTrunkTrunksTrunkIdHandler,
  getAccountsAccountIdTrustedDomainsHandler,
  putAccountsAccountIdUsersUserIdAccountHandler,
} from '../routes'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    getAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts',
    postAccountsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId',
    getAccountsAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounts/:accountId',
    deleteAccountsAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/billing',
    getAccountsAccountIdBillingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/accounts/:accountId/billing',
    patchAccountsAccountIdBillingHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/billing/invoices',
    getAccountsAccountIdBillingInvoicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/billing/invoices/:invoiceId',
    getAccountsAccountIdBillingInvoicesInvoiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/lock_settings',
    getAccountsAccountIdLockSettingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/accounts/:accountId/lock_settings',
    patchAccountsAccountIdLockSettingsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/managed_domains',
    getAccountsAccountIdManagedDomainsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/accounts/:accountId/options',
    patchAccountsAccountIdOptionsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts/:accountId/owner',
    putAccountsAccountIdOwnerHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/accounts/:accountId/phone/settings',
    patchAccountsAccountIdPhoneSettingsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:accountId/phone/setup',
    postAccountsAccountIdPhoneSetupHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:accountId/phone/sip_trunk/trunks',
    postAccountsAccountIdPhoneSipTrunkTrunksHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/accounts/:accountId/phone/sip_trunk/trunks/:sipTrunkId',
    patchAccountsAccountIdPhoneSipTrunkTrunksSipTrunkIdHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:accountId/plans',
    getAccountsAccountIdPlansHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:accountId/plans',
    postAccountsAccountIdPlansHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts/:accountId/plans/addons',
    putAccountsAccountIdPlansAddonsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:accountId/plans/addons',
    postAccountsAccountIdPlansAddonsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/accounts/:accountId/plans/addons/status',
    patchAccountsAccountIdPlansAddonsStatusHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts/:accountId/plans/base',
    putAccountsAccountIdPlansBaseHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/accounts/:accountId/plans/base/status',
    patchAccountsAccountIdPlansBaseStatusHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/plans/usage',
    getAccountsAccountIdPlansUsageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/recordings',
    getAccountsAccountIdRecordingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/settings',
    getAccountsAccountIdSettingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/accounts/:accountId/settings',
    patchAccountsAccountIdSettingsHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:accountId/settings/virtual_backgrounds',
    postAccountsAccountIdSettingsVirtualBackgroundsHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounts/:accountId/settings/virtual_backgrounds',
    deleteAccountsAccountIdSettingsVirtualBackgroundsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/sip_trunk/callout_countries',
    getAccountsAccountIdSipTrunkCalloutCountriesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:accountId/sip_trunk/callout_countries',
    postAccountsAccountIdSipTrunkCalloutCountriesHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounts/:accountId/sip_trunk/callout_countries/:countryId',
    deleteAccountsAccountIdSipTrunkCalloutCountriesCountryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/sip_trunk/internal_numbers',
    getAccountsAccountIdSipTrunkInternalNumbersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:accountId/sip_trunk/internal_numbers',
    postAccountsAccountIdSipTrunkInternalNumbersHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounts/:accountId/sip_trunk/internal_numbers/:numberId',
    deleteAccountsAccountIdSipTrunkInternalNumbersNumberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:accountId/sip_trunk/numbers',
    postAccountsAccountIdSipTrunkNumbersHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounts/:accountId/sip_trunk/numbers',
    deleteAccountsAccountIdSipTrunkNumbersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/accounts/:accountId/sip_trunk/settings',
    patchAccountsAccountIdSipTrunkSettingsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/sip_trunk/trunks',
    getAccountsAccountIdSipTrunkTrunksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:accountId/sip_trunk/trunks',
    postAccountsAccountIdSipTrunkTrunksHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounts/:accountId/sip_trunk/trunks/:trunkId',
    deleteAccountsAccountIdSipTrunkTrunksTrunkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/trusted_domains',
    getAccountsAccountIdTrustedDomainsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts/:accountId/users/:userId/account',
    putAccountsAccountIdUsersUserIdAccountHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
