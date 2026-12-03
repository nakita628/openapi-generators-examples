import { Hono } from 'hono'
import {
  getBalanceOverviewCompaniesCompanyAccountCodeBalancesHandler,
  getBalanceOverviewMerchantsMerchantAccountCodeBalancesHandler,
} from '../routes'

export const balanceOverviewHandler = new Hono()
  .get(
    '/balanceOverview/companies/:companyAccountCode/balances',
    getBalanceOverviewCompaniesCompanyAccountCodeBalancesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/balanceOverview/merchants/:merchantAccountCode/balances',
    getBalanceOverviewMerchantsMerchantAccountCodeBalancesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
