import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const v2Handler = new Hono().get(
  '/v2/instagram/hashtags-cleaner',
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ post: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
