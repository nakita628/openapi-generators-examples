import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { StoredValueVoidRequestSchema } from '../components'

export const voidTransactionHandler = new Hono().post(
  '/voidTransaction',
  sValidator('json', Schema.toStandardSchemaV1(StoredValueVoidRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
