import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { TransactionStatusRequestSchema } from '../components'

export const transactionstatusHandler = new Hono().post(
  '/transactionstatus',
  sValidator('json', TransactionStatusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
