import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const licenseHandler = new Hono().get(
  '/license/:license_id/',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ license_id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
