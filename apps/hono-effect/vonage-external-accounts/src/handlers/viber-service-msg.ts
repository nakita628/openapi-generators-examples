import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const viberServiceMsgHandler = new Hono().get(
  '/viber_service_msg/:external_id',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ external_id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
