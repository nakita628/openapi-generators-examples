import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorResponse } from '../components'

export const timeHandler = new Hono().get(
  '/time',
  describeRoute({
    description: 'This returns the service time in milliseconds since the epoch.',
    operationId: 'getTime',
    responses: {
      '2XX': {
        content: {
          'application/json': { schema: resolver(type('number.integer[]')) },
          'application/x-msgpack': { schema: resolver(type('number.integer[]')) },
          'text/html': { schema: resolver(type('string')) },
        },
        description: 'OK',
      },
      default: ErrorResponse,
    },
    security: [],
    summary: 'Get the service time',
    tags: ['Stats'],
  }),
  validator('query', type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })),
  validator('header', type({ 'x-ably-version?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
