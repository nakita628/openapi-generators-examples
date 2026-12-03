import { Elysia } from 'elysia'
import {
  ActionSchema,
  AmountSchema,
  BalanceSchema,
  BalancePlatformNotificationResponseSchema,
  DynamicOfferSchema,
  DynamicOfferRepaymentSchema,
  GrantSchema,
  GrantCounterpartySchema,
  GrantOfferSchema,
  GrantOfferFeeSchema,
  RepaymentSchema,
  RepaymentTermSchema,
  StatusSchema,
  ThresholdRepaymentSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    Action: ActionSchema,
    Amount: AmountSchema,
    Balance: BalanceSchema,
    BalancePlatformNotificationResponse: BalancePlatformNotificationResponseSchema,
    DynamicOffer: DynamicOfferSchema,
    DynamicOfferRepayment: DynamicOfferRepaymentSchema,
    Grant: GrantSchema,
    GrantCounterparty: GrantCounterpartySchema,
    GrantOffer: GrantOfferSchema,
    GrantOfferFee: GrantOfferFeeSchema,
    Repayment: RepaymentSchema,
    RepaymentTerm: RepaymentTermSchema,
    Status: StatusSchema,
    ThresholdRepayment: ThresholdRepaymentSchema,
  })
  .post('/webhooks/balancePlatform.balanceAccountHolder.capitalOffer.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GrantOffer',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Static offers'],
      summary: 'Static offer created',
      description:
        'Adyen sends this webhook to provide details about a static offer that has been created for an account holder.',
      operationId: 'post-balancePlatform.balanceAccountHolder.capitalOffer.created',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.capital.dynamicOffer.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DynamicOffer',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Dynamic offers'],
      summary: 'Dynamic offer created',
      description:
        'Adyen sends this webhook to provide details about a dynamic offer that has been created for an account holder.',
      operationId: 'post-balancePlatform.capital.dynamicOffer.created',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.grants.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Grant',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Grants'],
      summary: 'Grant created',
      description:
        'After a grant is created, Adyen sends this webhook with information about the grant.\n\n',
      operationId: 'post-balancePlatform.grants.created',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.grants.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Grant',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['Grants'],
      summary: 'Grant updated',
      description:
        'After a grant is updated, Adyen sends this webhook with information about the grant.\n\nFor example, you receive this webhook when the financing amount is disbursed to your user, or when your user repays the financing amount.',
      operationId: 'post-balancePlatform.grants.updated',
      security: [{ BasicAuth: [] }],
    },
  })
