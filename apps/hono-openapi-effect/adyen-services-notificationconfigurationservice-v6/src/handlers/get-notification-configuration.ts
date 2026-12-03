import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  GetNotificationConfigurationRequestSchema,
  GetNotificationConfigurationResponseSchema,
  ServiceErrorSchema,
} from '../components'

export const getNotificationConfigurationHandler = new Hono().post(
  '/getNotificationConfiguration',
  describeRoute({
    tags: ['General'],
    summary: 'Get a notification subscription configuration',
    description: 'Returns the details of the configuration of a notification subscription.',
    operationId: 'post-getNotificationConfiguration',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              basic: { $ref: '#/components/examples/post-getNotificationConfiguration-basic-200' },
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
  validator('json', Schema.toStandardSchemaV1(GetNotificationConfigurationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
