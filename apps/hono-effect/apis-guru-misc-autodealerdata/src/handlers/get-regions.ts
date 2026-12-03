import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const getRegionsHandler = new Hono().get(
  '/getRegions',
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ jwt: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
