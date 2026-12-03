import { Hono } from 'hono'
import {
  getAccountsHandler,
  getAccountsAccountIdHandler,
  getAccountsAccountIdAdclientsHandler,
  getAccountsAccountIdAdclientsAdClientIdAdcodeHandler,
  getAccountsAccountIdAdclientsAdClientIdAdunitsHandler,
  getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdHandler,
  getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdAdcodeHandler,
  getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdCustomchannelsHandler,
  getAccountsAccountIdAdclientsAdClientIdCustomchannelsHandler,
  getAccountsAccountIdAdclientsAdClientIdCustomchannelsCustomChannelIdHandler,
  getAccountsAccountIdAdclientsAdClientIdCustomchannelsCustomChannelIdAdunitsHandler,
  getAccountsAccountIdAdclientsAdClientIdUrlchannelsHandler,
  getAccountsAccountIdAlertsHandler,
  deleteAccountsAccountIdAlertsAlertIdHandler,
  getAccountsAccountIdPaymentsHandler,
  getAccountsAccountIdReportsHandler,
  getAccountsAccountIdReportsSavedHandler,
  getAccountsAccountIdReportsSavedReportIdHandler,
  getAccountsAccountIdSavedadstylesHandler,
  getAccountsAccountIdSavedadstylesSavedAdStyleIdHandler,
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
    '/accounts/:accountId/adclients/:adClientId/adcode',
    getAccountsAccountIdAdclientsAdClientIdAdcodeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/adclients/:adClientId/adunits',
    getAccountsAccountIdAdclientsAdClientIdAdunitsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/adclients/:adClientId/adunits/:adUnitId',
    getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdHandler(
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
    '/accounts/:accountId/adclients/:adClientId/adunits/:adUnitId/customchannels',
    getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdCustomchannelsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:accountId/adclients/:adClientId/customchannels',
    getAccountsAccountIdAdclientsAdClientIdCustomchannelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/adclients/:adClientId/customchannels/:customChannelId',
    getAccountsAccountIdAdclientsAdClientIdCustomchannelsCustomChannelIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:accountId/adclients/:adClientId/customchannels/:customChannelId/adunits',
    getAccountsAccountIdAdclientsAdClientIdCustomchannelsCustomChannelIdAdunitsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:accountId/adclients/:adClientId/urlchannels',
    getAccountsAccountIdAdclientsAdClientIdUrlchannelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/alerts',
    getAccountsAccountIdAlertsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounts/:accountId/alerts/:alertId',
    deleteAccountsAccountIdAlertsAlertIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/payments',
    getAccountsAccountIdPaymentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/reports',
    getAccountsAccountIdReportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/reports/saved',
    getAccountsAccountIdReportsSavedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/reports/:savedReportId',
    getAccountsAccountIdReportsSavedReportIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/savedadstyles',
    getAccountsAccountIdSavedadstylesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/savedadstyles/:savedAdStyleId',
    getAccountsAccountIdSavedadstylesSavedAdStyleIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
