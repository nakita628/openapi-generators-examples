import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const filesHandler = new Hono().put(
  '/files/:filename',
  describeRoute({ responses: { default: { description: 'OK' } } }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
