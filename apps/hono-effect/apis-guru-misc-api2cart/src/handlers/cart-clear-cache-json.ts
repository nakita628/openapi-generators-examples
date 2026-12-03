import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const cartClearCacheJsonHandler = new Hono().post(
  '/cart.clear_cache.json',
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ cache_type: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
