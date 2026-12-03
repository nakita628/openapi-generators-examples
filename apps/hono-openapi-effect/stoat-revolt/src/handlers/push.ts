import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, WebPushSubscriptionSchema } from '../components'

export const pushHandler = new Hono()
  .post(
    '/push/subscribe',
    describeRoute({
      tags: ['Web Push'],
      summary: 'Push Subscribe',
      description:
        'Create a new Web Push subscription.\n\nIf an existing subscription exists on this session, it will be removed.',
      operationId: 'subscribe_subscribe',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(WebPushSubscriptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/push/unsubscribe',
    describeRoute({
      tags: ['Web Push'],
      summary: 'Unsubscribe',
      description: 'Remove the Web Push subscription associated with the current session.',
      operationId: 'unsubscribe_unsubscribe',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
