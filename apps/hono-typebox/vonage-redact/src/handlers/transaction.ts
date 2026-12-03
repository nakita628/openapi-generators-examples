import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { RedactTransactionSchema } from '../components'

export const transactionHandler = new Hono().post(
  '/transaction',
  tbValidator('json', RedactTransactionSchema),
  (c) => { throw new Error('Not implemented') },
)
