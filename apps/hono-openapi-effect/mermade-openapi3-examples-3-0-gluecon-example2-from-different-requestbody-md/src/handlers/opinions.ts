import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const opinionsHandler = new Hono().post(
  '/opinions',
  describeRoute({ responses: { '200': { description: 'OK' } } }),
  validator('json', Schema.toStandardSchemaV1(Schema.String)),
  (c) => { throw new Error('Not implemented') },
)
