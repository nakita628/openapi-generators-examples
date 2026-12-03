import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { RedactTransactionSchema } from '../components'

export const transactionHandler = new Hono().post(
  '/transaction',
  sValidator('json', RedactTransactionSchema),
  (c) => { throw new Error('Not implemented') },
)
