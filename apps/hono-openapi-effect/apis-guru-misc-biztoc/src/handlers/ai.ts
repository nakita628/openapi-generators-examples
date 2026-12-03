import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const aiHandler = new Hono().get(
  '/ai/news',
  describeRoute({
    operationId: 'getNews',
    responses: { '200': { description: 'OK' } },
    summary: 'Retrieves the latest news whose content contains the query string.',
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
