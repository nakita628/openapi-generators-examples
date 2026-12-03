import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { APIStatusSchema, NotModifiedResponse, UnauthorizedResponse } from '../components'

export const statusHandler = new Hono().get(
  '/status',
  describeRoute({
    description: 'Returns API status, and TBA status information.',
    operationId: 'getStatus',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIStatusSchema)) },
        },
        description: 'Successful response',
        headers: {
          'Cache-Control': {
            description:
              'The `Cache-Control` header, in particular the `max-age` value, contains the number of seconds the result should be considered valid for. During this time subsequent calls should return from the local cache directly.',
            schema: { type: 'string' },
          },
          ETag: {
            description:
              'Specifies the version of the most recent response. Used by clients in the `If-None-Match` request header.',
            schema: { type: 'string' },
          },
        },
      },
      '304': NotModifiedResponse,
      '401': UnauthorizedResponse,
    },
    security: [{ apiKey: [] }],
    tags: ['TBA'],
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
