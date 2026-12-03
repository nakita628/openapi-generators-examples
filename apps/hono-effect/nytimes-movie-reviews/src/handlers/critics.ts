import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const criticsHandler = new Hono().get(
  '/critics/:resource-type.json',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'resource-type': Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
