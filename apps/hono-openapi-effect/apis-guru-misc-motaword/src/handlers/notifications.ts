import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, NotificationSubscriptionSchema, OperationStatusSchema } from '../components'

export const notificationsHandler = new Hono()
  .post(
    '/notifications/subscribe',
    describeRoute({
      description: 'Subscribe to push notifications to receive project and platform notifications.',
      operationId: 'subscribeNotification',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationStatusSchema)),
            },
          },
          description: 'Saved notification subscription information',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'MissingParameter | Failed to save subscription',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'UserNotFound',
        },
      },
      summary: 'Subscribe to push notifications',
      tags: ['User'],
    }),
    validator('json', Schema.toStandardSchemaV1(NotificationSubscriptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications/unsubscribe',
    describeRoute({
      operationId: 'unsubscribeNotification',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationStatusSchema)),
            },
          },
          description: 'Deleted notification subscription information',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'MissingParameter | Failed to delete subscription',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'UserNotFound',
        },
      },
      tags: ['User'],
    }),
    validator('json', Schema.toStandardSchemaV1(NotificationSubscriptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
