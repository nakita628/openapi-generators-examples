import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorResponse } from '../components'

export const timeHandler = new Hono().get(
  '/time',
  describeRoute({
    security: [],
    summary: 'Get the service time',
    operationId: 'getTime',
    description: 'This returns the service time in milliseconds since the epoch.',
    tags: ['Stats'],
    responses: {
      '2XX': {
        description: 'OK',
        content: {
          'application/json': { schema: resolver(z.array(z.int())) },
          'application/x-msgpack': { schema: resolver(z.array(z.int())) },
          'text/html': { schema: resolver(z.string()) },
        },
      },
      default: ErrorResponse,
    },
  }),
  validator(
    'query',
    z.object({ format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional() }),
  ),
  validator('header', z.object({ 'x-ably-version': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
