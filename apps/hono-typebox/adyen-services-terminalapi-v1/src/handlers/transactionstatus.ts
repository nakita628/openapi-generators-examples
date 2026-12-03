import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { TransactionStatusRequestSchema } from '../components'

export const transactionstatusHandler = new Hono().post(
  '/transactionstatus',
  tbValidator('json', TransactionStatusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
