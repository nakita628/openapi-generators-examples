import { Elysia } from 'elysia'
import {
  ForwardApiNotificationDataSchema,
  ForwardApiNotificationRequestSchema,
  ForwardApiNotificationResponseSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    ForwardApiNotificationData: ForwardApiNotificationDataSchema,
    ForwardApiNotificationRequest: ForwardApiNotificationRequestSchema,
    ForwardApiNotificationResponse: ForwardApiNotificationResponseSchema,
  })
  .post('/webhooks/forwardApi.notification', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ForwardApiNotificationRequest',
    response: { 200: 'ForwardApiNotificationResponse' },
    detail: {
      tags: ['General'],
      summary: 'Forward API request completed',
      description: 'Adyen forwarded a payment request to the third-party service on your behalf.',
      operationId: 'post-forwardApi.notification',
      security: [{ BasicAuth: [] }],
    },
  })
