import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const envImpactHandler = new Hono().get(
  '/env-impact/:period',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ period: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
