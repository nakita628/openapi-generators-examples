import { Elysia } from 'elysia'
import {
  AmountSchema,
  BalanceAccountBalanceNotificationRequestSchema,
  BalanceNotificationDataSchema,
  BalancePlatformNotificationResponseSchema,
  BalancesSchema,
  ReleaseBlockedBalanceNotificationDataSchema,
  ReleasedBlockedBalanceNotificationRequestSchema,
  ResourceReferenceSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    Amount: AmountSchema,
    BalanceAccountBalanceNotificationRequest: BalanceAccountBalanceNotificationRequestSchema,
    BalanceNotificationData: BalanceNotificationDataSchema,
    BalancePlatformNotificationResponse: BalancePlatformNotificationResponseSchema,
    Balances: BalancesSchema,
    ReleaseBlockedBalanceNotificationData: ReleaseBlockedBalanceNotificationDataSchema,
    ReleasedBlockedBalanceNotificationRequest: ReleasedBlockedBalanceNotificationRequestSchema,
    ResourceReference: ResourceReferenceSchema,
  })
  .post('/webhooks/balancePlatform.balanceAccount.balance.block.released', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ReleasedBlockedBalanceNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Balances'],
      summary: 'Blocked funds released',
      description:
        'Adyen sends this webhook when funds that were previously blocked are released, making them available. Funds may be blocked for reasons such as:\n\n**Collateral for payments**: Funds are held to secure loans or payments, and are released upon repayment.\n\n**Risk mitigation**: Funds are held to cover potential risks like chargebacks, and are released after a set period, such as a return window.\n\n',
      operationId: 'post-balancePlatform.balanceAccount.balance.block.released',
    },
  })
  .post('/webhooks/balancePlatform.balanceAccount.balance.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BalanceAccountBalanceNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Balances'],
      summary: 'Balance updated',
      description:
        'Adyen sends this webhook when the specified balance type reaches or drops below the threshold you configured.',
      operationId: 'post-balancePlatform.balanceAccount.balance.updated',
    },
  })
