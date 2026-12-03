import { Elysia, t } from 'elysia'
import {
  AmountSchema,
  NegativeBalanceCompensationWarningNotificationDataSchema,
  NegativeBalanceCompensationWarningNotificationRequestSchema,
  ResourceReferenceSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    Amount: AmountSchema,
    NegativeBalanceCompensationWarningNotificationData:
      NegativeBalanceCompensationWarningNotificationDataSchema,
    NegativeBalanceCompensationWarningNotificationRequest:
      NegativeBalanceCompensationWarningNotificationRequestSchema,
    ResourceReference: ResourceReferenceSchema,
  })
  .post(
    '/webhooks/balancePlatform.negativeBalanceCompensationWarning.scheduled',
    ({ body }) => { throw new Error('Not implemented') },
    {
      body: 'NegativeBalanceCompensationWarningNotificationRequest',
      response: { 200: t.Void() },
      detail: {
        tags: ['General'],
        summary: 'Negative balance compensation scheduled',
        description:
          'Adyen sends this webhook to inform you about a balance account whose balance has been negative for 20 or more days. If you do not transfer funds to that balance account to cover the negative balance before the scheduled compensation date, a transfer is made from your liable balance account on that date.',
        operationId: 'post-balancePlatform.negativeBalanceCompensationWarning.scheduled',
        security: [{ BasicAuth: [] }],
      },
    },
  )
