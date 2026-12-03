import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  InvestmentsHoldingsGetRequestSchema,
  InvestmentsAuthGetRequestSchema,
  InvestmentsTransactionsGetRequestSchema,
  InvestmentsRefreshRequestSchema,
} from '../components'

export const investmentsHandler = new Hono()
  .post(
    '/investments/holdings/get',
    tbValidator('json', InvestmentsHoldingsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/investments/transactions/get',
    tbValidator('json', InvestmentsTransactionsGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/investments/refresh', tbValidator('json', InvestmentsRefreshRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/investments/auth/get', tbValidator('json', InvestmentsAuthGetRequestSchema), (c) => { throw new Error('Not implemented') })
