import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { HTTPValidationErrorSchema } from '../components'

export const notificationsHandler = new Hono()
  .get(
    '/notifications/pubkey',
    describeRoute({
      tags: ['Notifications'],
      summary: 'Get VAPID public key',
      description:
        '**Access:** Any authenticated user.\n\nGets the VAPID public key for the notifications.\n    Returns the public key or an error if notifications are not enabled.',
      operationId: 'get_vapid_pub_key_notifications_pubkey_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications/register',
    describeRoute({
      tags: ['Notifications'],
      summary: 'Register notifications',
      description:
        '**Access:** Any authenticated user.\n\nRegisters a notifications subscription.\n    Returns a success message or an error if the subscription is not provided.',
      operationId: 'register_notifications_notifications_register_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    validator('json', type('unknown')),
    (c) => { throw new Error('Not implemented') },
  )
