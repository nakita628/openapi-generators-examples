import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const sharedItemsAppItemsHandler = new Hono().get(
  '/shared_items#app_items',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ boxapi: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
