import { Hono } from 'hono'
import {
  getAccountsHandler,
  getAccountsAccountIdHandler,
  getAccountsAccountIdAdclientsHandler,
  getAccountsAccountIdAdclientsAdClientIdHandler,
  getAccountsAccountIdAdclientsAdClientIdAdunitsHandler,
  putAccountsAccountIdAdclientsAdClientIdAdunitsHandler,
  postAccountsAccountIdAdclientsAdClientIdAdunitsHandler,
  patchAccountsAccountIdAdclientsAdClientIdAdunitsHandler,
  getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdHandler,
  deleteAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdHandler,
  getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdAdcodeHandler,
  getAccountsAccountIdReportsHandler,
} from '../routes'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    getAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId',
    getAccountsAccountIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/adclients',
    getAccountsAccountIdAdclientsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/adclients/:adClientId',
    getAccountsAccountIdAdclientsAdClientIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/adclients/:adClientId/adunits',
    getAccountsAccountIdAdclientsAdClientIdAdunitsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts/:accountId/adclients/:adClientId/adunits',
    putAccountsAccountIdAdclientsAdClientIdAdunitsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:accountId/adclients/:adClientId/adunits',
    postAccountsAccountIdAdclientsAdClientIdAdunitsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/accounts/:accountId/adclients/:adClientId/adunits',
    patchAccountsAccountIdAdclientsAdClientIdAdunitsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:accountId/adclients/:adClientId/adunits/:adUnitId',
    getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/accounts/:accountId/adclients/:adClientId/adunits/:adUnitId',
    deleteAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:accountId/adclients/:adClientId/adunits/:adUnitId/adcode',
    getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdAdcodeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:accountId/reports',
    getAccountsAccountIdReportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
