import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const curatedSetsHandler = new Hono().get(
  '/curated_sets/:slug',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
