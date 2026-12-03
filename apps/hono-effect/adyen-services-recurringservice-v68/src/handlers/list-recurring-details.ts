import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { RecurringDetailsRequestSchema } from '../components'

export const listRecurringDetailsHandler = new Hono().post(
  '/listRecurringDetails',
  sValidator('json', Schema.toStandardSchemaV1(RecurringDetailsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
