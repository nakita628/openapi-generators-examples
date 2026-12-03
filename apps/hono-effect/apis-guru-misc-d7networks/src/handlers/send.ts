import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SendSMSRequestSchema } from '../components'

export const sendHandler = new Hono().post(
  '/send',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'content-type': Schema.String, accept: Schema.String }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(SendSMSRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
