import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ServiceErrorSchema,
  TestNotificationConfigurationRequestSchema,
  TestNotificationConfigurationResponseSchema,
} from '../components'

export const testNotificationConfigurationHandler = new Hono().post(
  '/testNotificationConfiguration',
  describeRoute({
    tags: ['General'],
    summary: 'Test a notification configuration',
    description:
      'Tests an existing notification subscription configuration. For each event type specified, a test notification will be generated and sent to the URL configured in the subscription specified.',
    operationId: 'post-testNotificationConfiguration',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              basic: { $ref: '#/components/examples/post-testNotificationConfiguration-basic-200' },
            },
            schema: resolver(
              Schema.toStandardSchemaV1(TestNotificationConfigurationResponseSchema),
            ),
          },
        },
        description: 'OK - the request has succeeded.',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Bad Request - a problem reading or understanding the request.',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Unauthorized - authentication required.',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Forbidden - insufficient permissions to process the request.',
      },
      '422': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Unprocessable Entity - a request validation error.',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Internal Server Error - the server could not process the request.',
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(TestNotificationConfigurationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
