import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const webhookDeleteJsonHandler = new Hono().delete(
  '/webhook.delete.json',
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
