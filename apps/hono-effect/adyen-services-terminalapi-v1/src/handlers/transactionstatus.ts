import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TransactionStatusRequestSchema } from '../components'

export const transactionstatusHandler = new Hono().post(
  '/transactionstatus',
  sValidator('json', Schema.toStandardSchemaV1(TransactionStatusRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
