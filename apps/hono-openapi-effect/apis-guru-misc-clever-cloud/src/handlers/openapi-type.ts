import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const openapiTypeHandler = new Hono().get(
  '/openapi.:type',
  describeRoute({
    description: 'Get the swagger for this API as {type}. Type can be either "yml" or "json".',
    responses: { '200': { description: 'This API swagger documentation in {type} format.' } },
    summary: 'Get the swagger for this API as {type}',
    tags: ['all'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
