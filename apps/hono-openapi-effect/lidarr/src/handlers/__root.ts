import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({ tags: ['StaticResource'], responses: { '200': { description: 'OK' } } }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
