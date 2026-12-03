import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AdvancedRequestValueSchema } from '../components'

export const batchHandler = new Hono().post(
  '/batch',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(Schema.Record(Schema.String, AdvancedRequestValueSchema)),
  ),
  (c) => { throw new Error('Not implemented') },
)
