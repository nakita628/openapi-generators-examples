import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const actionWebhookFailuresHandler = new Hono().post(
  '/action_webhook_failures/:id/retry',
  describeRoute({
    description: 'retry Action Webhook Failure',
    operationId: 'PostActionWebhookFailuresIdRetry',
    responses: {
      '201': {
        description: 'The ActionWebhookFailures object.',
        'x-ms-summary': 'The ActionWebhookFailures object.',
      },
      '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
      '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
      '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
      '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
      '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
      '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
      '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
      '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
      '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
      '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
    },
    summary: 'retry Action Webhook Failure',
    tags: ['action_webhook_failures'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
