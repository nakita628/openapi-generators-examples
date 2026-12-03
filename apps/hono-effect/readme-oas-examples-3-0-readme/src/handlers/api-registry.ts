import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const apiRegistryHandler = new Hono().get(
  '/api-registry/:uuid',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
