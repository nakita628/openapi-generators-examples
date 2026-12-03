import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(SuccessStatusSchema)) },
        },
      },
    },
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'log-slow-requests-time-ms': Schema.Number.check(Schema.isInt()) }).annotate({
        jsonSchemaExamples: ['{"log-slow-requests-time-ms": 2000}\n'],
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
