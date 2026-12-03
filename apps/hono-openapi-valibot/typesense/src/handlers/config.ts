import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { SuccessStatusSchema } from '../components'

export const configHandler = new Hono().post(
  '/config',
  describeRoute({
    tags: ['operations'],
    summary: 'Toggle Slow Request Log',
    description:
      'Enable logging of requests that take over a defined threshold of time. Default is `-1` which disables slow request logging. Slow requests are logged to the primary log file, with the prefix SLOW REQUEST.',
    operationId: 'toggleSlowRequestLog',
    responses: {
      '200': {
        description: 'Toggle Slow Request Log database succeeded.',
        content: { 'application/json': { schema: resolver(SuccessStatusSchema) } },
      },
    },
  }),
  validator(
    'json',
    v.pipe(
      v.object({ 'log-slow-requests-time-ms': v.pipe(v.number(), v.integer()) }),
      v.metadata({ examples: ['{"log-slow-requests-time-ms": 2000}\n'] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
