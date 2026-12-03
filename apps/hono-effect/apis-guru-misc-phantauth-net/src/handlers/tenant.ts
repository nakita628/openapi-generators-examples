import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const tenantHandler = new Hono().get(
  '/tenant/:tenantname',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenantname: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
