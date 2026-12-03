import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  InvestmentsHoldingsGetRequestSchema,
  InvestmentsAuthGetRequestSchema,
  InvestmentsTransactionsGetRequestSchema,
  InvestmentsRefreshRequestSchema,
} from '../components'

export const investmentsHandler = new Hono()
  .post(
    '/investments/holdings/get',
    sValidator('json', InvestmentsHoldingsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/investments/transactions/get',
    sValidator('json', InvestmentsTransactionsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/investments/refresh', sValidator('json', InvestmentsRefreshRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/investments/auth/get', sValidator('json', InvestmentsAuthGetRequestSchema), (c) => { throw new Error('Not implemented') })
