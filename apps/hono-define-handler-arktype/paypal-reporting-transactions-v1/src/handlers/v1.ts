import { Hono } from 'hono'
import { getV1ReportingTransactionsHandler, getV1ReportingBalancesHandler } from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/reporting/transactions',
    getV1ReportingTransactionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/reporting/balances',
    getV1ReportingBalancesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
