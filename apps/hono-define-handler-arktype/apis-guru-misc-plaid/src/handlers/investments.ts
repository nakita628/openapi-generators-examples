import { Hono } from 'hono'
import { postInvestmentsHoldingsGetHandler, postInvestmentsTransactionsGetHandler } from '../routes'

export const investmentsHandler = new Hono()
  .post(
    '/investments/holdings/get',
    postInvestmentsHoldingsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/investments/transactions/get',
    postInvestmentsTransactionsGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
