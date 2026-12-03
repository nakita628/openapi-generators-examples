import { Elysia } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { NotificationsModel } from './model'

export const notifications = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .get('/notifications/pubkey', () => { throw new Error('Not implemented') }, {
    response: { 200: NotificationsModel.get_vapid_pub_key_notifications_pubkey_getResponse200 },
    detail: {
      tags: ['Notifications'],
      summary: 'Get VAPID public key',
      description:
        '**Access:** Any authenticated user.\n\nGets the VAPID public key for the notifications.\n    Returns the public key or an error if notifications are not enabled.',
      operationId: 'get_vapid_pub_key_notifications_pubkey_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .post('/notifications/register', ({ body }) => { throw new Error('Not implemented') }, {
    body: NotificationsModel.register_notifications_notifications_register_postBody,
    response: {
      200: NotificationsModel.register_notifications_notifications_register_postResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Notifications'],
      summary: 'Register notifications',
      description:
        '**Access:** Any authenticated user.\n\nRegisters a notifications subscription.\n    Returns a success message or an error if the subscription is not provided.',
      operationId: 'register_notifications_notifications_register_post',
      security: [{ frigateUserAuth: [] }],
    },
  })
