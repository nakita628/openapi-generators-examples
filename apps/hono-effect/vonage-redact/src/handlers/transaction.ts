import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { RedactTransactionSchema } from '../components'

export const transactionHandler = new Hono().post(
  '/transaction',
  sValidator('json', Schema.toStandardSchemaV1(RedactTransactionSchema)),
  (c) => { throw new Error('Not implemented') },
)
