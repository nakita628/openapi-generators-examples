import { Hono } from 'hono'
import {
  getAccountHandler,
  postAccountHandler,
  getAccountDomainwhitelistHandler,
  postAccountDomainwhitelistHandler,
  deleteAccountDomainwhitelistWhitelistIdHandler,
  getAccountGuestsHandler,
  postAccountGuestsHandler,
  getAccountGuestsCountHandler,
  getAccountGuestsGuestIdHandler,
  postAccountGuestsGuestIdHandler,
  deleteAccountGuestsGuestIdHandler,
  getAccountGuestsGuestIdPermissionsHandler,
  getAccountGuestsGuestIdPermissionsCountHandler,
  putAccountGuestsGuestIdTypePermissionsPatchHandler,
  postAccountGuestsGuestIdTypePermissionsPatchHandler,
  getAccountIpblacklistHandler,
  postAccountIpblacklistHandler,
  deleteAccountIpblacklistBlacklistIdHandler,
  getAccountPlanHandler,
} from '../routes'

export const accountHandler = new Hono()
  .get(
    '/account',
    getAccountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account',
    postAccountHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/domainwhitelist',
    getAccountDomainwhitelistHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/domainwhitelist',
    postAccountDomainwhitelistHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/domainwhitelist/:whitelistId',
    deleteAccountDomainwhitelistWhitelistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/guests',
    getAccountGuestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/guests',
    postAccountGuestsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/guests/count',
    getAccountGuestsCountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/guests/:guestId',
    getAccountGuestsGuestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/guests/:guestId',
    postAccountGuestsGuestIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/guests/:guestId',
    deleteAccountGuestsGuestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/guests/:guestId/permissions',
    getAccountGuestsGuestIdPermissionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/guests/:guestId/permissions/count',
    getAccountGuestsGuestIdPermissionsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/guests/:guestId/:type/permissions/patch',
    putAccountGuestsGuestIdTypePermissionsPatchHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/guests/:guestId/:type/permissions/patch',
    postAccountGuestsGuestIdTypePermissionsPatchHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/ipblacklist',
    getAccountIpblacklistHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/ipblacklist',
    postAccountIpblacklistHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account/ipblacklist/:blacklistId',
    deleteAccountIpblacklistBlacklistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/plan',
    getAccountPlanHandler(async (c) => { throw new Error('Not implemented') }),
  )
