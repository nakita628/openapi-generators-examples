import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { APIStatusSchema, NotModifiedResponse, UnauthorizedResponse } from '../components'

export const statusHandler = new Hono().get(
  '/status',
  describeRoute({
    description: 'Returns API status, and TBA status information.',
    operationId: 'getStatus',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(APIStatusSchema) } },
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
  validator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
