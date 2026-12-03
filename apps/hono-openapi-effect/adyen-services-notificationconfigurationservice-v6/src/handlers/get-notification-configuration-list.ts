import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  EmptyRequestSchema,
  GetNotificationConfigurationListResponseSchema,
  ServiceErrorSchema,
} from '../components'

export const getNotificationConfigurationListHandler = new Hono().post(
  '/getNotificationConfigurationList',
  describeRoute({
    tags: ['General'],
    summary: 'Get a list of notification subscription configurations',
    description:
      'Returns the details of the configurations of all of the notification subscriptions in the platform of the executing user.',
    operationId: 'post-getNotificationConfigurationList',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              basic: {
                $ref: '#/components/examples/post-getNotificationConfigurationList-basic-200',
              },
            },
            schema: resolver(
              Schema.toStandardSchemaV1(GetNotificationConfigurationListResponseSchema),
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
  validator('json', Schema.toStandardSchemaV1(EmptyRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
