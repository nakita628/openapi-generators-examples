import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { BulkSMSRequestSchema } from '../components'

export const sendbatchHandler = new Hono().post(
  '/sendbatch',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'content-type': Schema.String, accept: Schema.String }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(BulkSMSRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
