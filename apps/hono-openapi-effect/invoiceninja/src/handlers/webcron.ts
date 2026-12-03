import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { _401Response, _403Response, _422Response, DefaultResponse } from '../components'

export const webcronHandler = new Hono().get(
  '/webcron',
  describeRoute({
    tags: ['webcron'],
    summary: 'Executes the task scheduler via a webcron service',
    description: 'Executes the task scheduler via a webcron service',
    operationId: 'getWebcron',
    responses: {
      '200': {
        description: 'Success response',
        headers: {
          'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
          'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
          'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
        },
      },
      '401': _401Response,
      '403': _403Response,
      '422': _422Response,
      default: DefaultResponse,
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-requested-with': Schema.String.annotate({ jsonSchemaExamples: ['XMLHttpRequest'] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
