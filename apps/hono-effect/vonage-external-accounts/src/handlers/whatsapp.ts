import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const whatsappHandler = new Hono().get(
  '/whatsapp/:external_id',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ external_id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
