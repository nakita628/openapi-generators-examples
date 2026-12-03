import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const responseHeadersHandler = new Hono()
  .get(
    '/response-headers',
    describeRoute({
      responses: { '200': { description: 'Response headers' } },
      summary: 'Returns a set of response headers from the query string.',
      tags: ['Response inspection'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ freeform: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/response-headers',
    describeRoute({
      responses: { '200': { description: 'Response headers' } },
      summary: 'Returns a set of response headers from the query string.',
      tags: ['Response inspection'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ freeform: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
