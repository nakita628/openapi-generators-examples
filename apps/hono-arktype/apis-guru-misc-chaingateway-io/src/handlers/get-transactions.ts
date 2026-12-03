import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetTransactionsRequestSchema } from '../components'

export const getTransactionsHandler = new Hono().post(
  '/getTransactions',
  sValidator('header', type({ authorization: 'string' })),
  sValidator('json', GetTransactionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
