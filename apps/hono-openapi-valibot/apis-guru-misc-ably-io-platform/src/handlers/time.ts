import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorResponse } from '../components'

export const timeHandler = new Hono().get(
  '/time',
  describeRoute({
    description: 'This returns the service time in milliseconds since the epoch.',
    operationId: 'getTime',
    responses: {
      '2XX': {
        content: {
          'application/json': { schema: resolver(v.array(v.pipe(v.number(), v.integer()))) },
          'application/x-msgpack': { schema: resolver(v.array(v.pipe(v.number(), v.integer()))) },
          'text/html': { schema: resolver(v.string()) },
        },
        description: 'OK',
      },
      default: ErrorResponse,
    },
    security: [],
    summary: 'Get the service time',
    tags: ['Stats'],
  }),
  validator(
    'query',
    v.partial(v.object({ format: v.picklist(['json', 'jsonp', 'msgpack', 'html']) })),
  ),
  validator('header', v.partial(v.object({ 'x-ably-version': v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
