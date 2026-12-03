import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          'application/json': { schema: resolver(v.array(v.pipe(v.number(), v.integer()))) },
          'application/x-msgpack': { schema: resolver(v.array(v.pipe(v.number(), v.integer()))) },
          'text/html': { schema: resolver(v.string()) },
        },
      },
      default: ErrorResponse,
    },
  }),
  validator(
    'query',
    v.partial(v.object({ format: v.picklist(['json', 'jsonp', 'msgpack', 'html']) })),
  ),
  validator('header', v.partial(v.object({ 'x-ably-version': v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
