import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const batchHandler = new Hono().get(
  '/batch',
  describeRoute({
    tags: [],
    summary: 'Batch Requests',
    description: 'Make up to 10 GET requests in a single, batched API call.',
    operationId: 'get-batch',
    security: [{ OAuth2: [] }],
    deprecated: false,
    responses: { '200': { description: 'Success' } },
  }),
  validator('query', Schema.toStandardSchemaV1(Schema.Struct({ urls: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
