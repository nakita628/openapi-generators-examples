import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const rankingsHandler = new Hono().get(
  '/rankings',
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ hero_id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
