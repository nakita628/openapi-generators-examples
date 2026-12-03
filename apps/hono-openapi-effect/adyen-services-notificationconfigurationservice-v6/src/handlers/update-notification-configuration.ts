import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  GetNotificationConfigurationResponseSchema,
  ServiceErrorSchema,
  UpdateNotificationConfigurationRequestSchema,
} from '../components'

export const updateNotificationConfigurationHandler = new Hono().post(
  '/updateNotificationConfiguration',
  describeRoute({
    tags: ['General'],
    summary: 'Update a notification subscription configuration',
    description:
      'Updates an existing notification subscription configuration. If you are updating the event types, you must provide all event types, otherwise the previous event type configuration will be overwritten.',
    operationId: 'post-updateNotificationConfiguration',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              basic: {
                $ref: '#/components/examples/post-updateNotificationConfiguration-basic-200',
              },
            },
            schema: resolver(Schema.toStandardSchemaV1(GetNotificationConfigurationResponseSchema)),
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
  validator('json', Schema.toStandardSchemaV1(UpdateNotificationConfigurationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
