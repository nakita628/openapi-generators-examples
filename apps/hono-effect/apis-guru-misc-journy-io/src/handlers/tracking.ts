import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const trackingHandler = new Hono().get(
  '/tracking/snippet',
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
