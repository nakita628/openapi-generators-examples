import { Elysia } from 'elysia'
import {
  AmountSchema,
  BalancePlatformNotificationResponseSchema,
  DisputeEventNotificationSchema,
  DisputeNotificationRequestSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    Amount: AmountSchema,
    BalancePlatformNotificationResponse: BalancePlatformNotificationResponseSchema,
    DisputeEventNotification: DisputeEventNotificationSchema,
    DisputeNotificationRequest: DisputeNotificationRequestSchema,
  })
  .post('/webhooks/balancePlatform.dispute.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DisputeNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['General'],
      summary: 'Dispute created',
      description:
        'Adyen sends this webhook when a dispute is created. This webhook only informs your server of requests. ',
      operationId: 'post-balancePlatform.dispute.created',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.dispute.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DisputeNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['General'],
      summary: 'Dispute updated',
      description:
        'Adyen sends this webhook when a dispute is updated. This webhook only informs your server of requests. ',
      operationId: 'post-balancePlatform.dispute.updated',
      security: [{ BasicAuth: [] }],
    },
  })
