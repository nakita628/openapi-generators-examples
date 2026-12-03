import { Elysia, t } from 'elysia'
import {
  BalanceDefinitionSchema,
  BalanceLimitSchema,
  ErrorModelSchema,
  LoyaltyProgramSchema,
  NodeResponseSchema,
  RedeemSchema,
  RuleConditionResponseSchema,
  TierSchema,
  TierGroupSchema,
  TransactionSchema,
  ValueResponseSchema,
} from '../../components/schemas'
import { LoyaltyModel } from './model'

export const loyalty = new Elysia()
  .model({
    BalanceDefinition: BalanceDefinitionSchema,
    BalanceLimit: BalanceLimitSchema,
    ErrorModel: ErrorModelSchema,
    LoyaltyProgram: LoyaltyProgramSchema,
    NodeResponse: NodeResponseSchema,
    Redeem: RedeemSchema,
    RuleConditionResponse: RuleConditionResponseSchema,
    Tier: TierSchema,
    TierGroup: TierGroupSchema,
    Transaction: TransactionSchema,
    ValueResponse: ValueResponseSchema,
  })
  .get('/loyalty/balance/programs/:pid/active-balance', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.getLoyaltyBalanceProgramsByPidActiveBalanceParams,
    query: LoyaltyModel.getLoyaltyBalanceProgramsByPidActiveBalanceQuery,
    response: {
      200: LoyaltyModel.getLoyaltyBalanceProgramsByPidActiveBalanceResponse200,
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Balance'],
      summary: 'Get Active Balances API',
      description: 'Returns Active Balances',
      operationId: 'getLoyaltyBalanceProgramsByPidActiveBalance',
    },
  })
  .get('/loyalty/balance/programs/:pid/balance-definitions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.getBalanceDefinitionListParams,
    query: LoyaltyModel.getBalanceDefinitionListQuery,
    response: {
      200: LoyaltyModel.getBalanceDefinitionListResponse200,
      204: 'ErrorModel',
      401: 'ErrorModel',
      403: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Balance'],
      summary: 'Get balance definition list',
      description: 'Returns balance definition page',
      operationId: 'getBalanceDefinitionList',
    },
  })
  .post('/loyalty/balance/programs/:pid/balance-definitions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.postLoyaltyBalanceProgramsByPidBalanceDefinitionsParams,
    body: LoyaltyModel.postLoyaltyBalanceProgramsByPidBalanceDefinitionsBody,
    response: {
      200: 'BalanceDefinition',
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Balance'],
      summary: 'Create balance definition',
      description: 'Creates balance definition and returns information',
      operationId: 'postLoyaltyBalanceProgramsByPidBalanceDefinitions',
    },
  })
  .get('/loyalty/balance/programs/:pid/balance-definitions/:bdid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.getBalanceDefinitionParams,
    query: LoyaltyModel.getBalanceDefinitionQuery,
    response: {
      200: 'BalanceDefinition',
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Balance'],
      summary: 'Get balance definition',
      description: 'Returns balance definition',
      operationId: 'getBalanceDefinition',
    },
  })
  .put('/loyalty/balance/programs/:pid/balance-definitions/:bdid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.updateBalanceDefinitionParams,
    body: LoyaltyModel.updateBalanceDefinitionBody,
    response: {
      200: 'BalanceDefinition',
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      422: 'ErrorModel',
      424: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Balance'],
      summary: 'Update balance definition',
      description: 'Updates Balance definition',
      operationId: 'updateBalanceDefinition',
    },
  })
  .delete('/loyalty/balance/programs/:pid/balance-definitions/:bdid', ({ params }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.deleteBalanceDefinitionParams,
    response: {
      204: t.Void(),
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Balance'],
      summary: 'Delete balance definition',
      description: 'Delete Balance definition',
      operationId: 'deleteBalanceDefinition',
    },
  })
  .post(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: LoyaltyModel.createBalanceLimitParams,
      body: LoyaltyModel.createBalanceLimitBody,
      response: {
        200: 'BalanceLimit',
        401: 'ErrorModel',
        403: 'ErrorModel',
        422: 'ErrorModel',
        424: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Balance'],
        summary: 'Create balance limits',
        description: 'Creates balance limit and sends the created UUID along with the data',
        operationId: 'createBalanceLimit',
      },
    },
  )
  .get(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits/:blid',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: LoyaltyModel.getBalanceLimitParams,
      query: LoyaltyModel.getBalanceLimitQuery,
      response: {
        200: 'BalanceLimit',
        401: 'ErrorModel',
        403: 'ErrorModel',
        404: 'ErrorModel',
        422: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Balance'],
        summary: 'Get balance limits',
        description: 'Fetches balance limits and send the created UUID along with the data',
        operationId: 'getBalanceLimit',
      },
    },
  )
  .put(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits/:blid',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: LoyaltyModel.updateBalanceLimitParams,
      body: LoyaltyModel.updateBalanceLimitBody,
      response: {
        200: 'BalanceLimit',
        401: 'ErrorModel',
        403: 'ErrorModel',
        404: 'ErrorModel',
        422: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Balance'],
        summary: 'Updates balance limit',
        description: 'Updates balance limit',
        operationId: 'updateBalanceLimit',
      },
    },
  )
  .delete(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits/:blid',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: LoyaltyModel.deleteBalanceLimitParams,
      response: {
        204: t.Void(),
        401: 'ErrorModel',
        403: 'ErrorModel',
        404: 'ErrorModel',
        422: 'ErrorModel',
        500: 'ErrorModel',
      },
      detail: {
        tags: ['Balance'],
        summary: 'Delete balance limit',
        description: 'Delete balance limit',
        operationId: 'deleteBalanceLimit',
      },
    },
  )
  .get('/loyalty/balance/programs/:pid/contact-balances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.getContactBalancesParams,
    query: LoyaltyModel.getContactBalancesQuery,
    response: {
      200: LoyaltyModel.getContactBalancesResponse200,
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Balance'],
      summary: 'Get balance list',
      description:
        'Returns contact balances for a given balance definition across all subscriptions.',
      operationId: 'getContactBalances',
    },
  })
  .post('/loyalty/balance/programs/:pid/create-order', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.createBalanceOrderParams,
    body: LoyaltyModel.createBalanceOrderBody,
    response: {
      200: LoyaltyModel.createBalanceOrderResponse200,
      401: 'ErrorModel',
      403: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Balance'],
      summary: 'Create balance order',
      description: 'Returns created order',
      operationId: 'createBalanceOrder',
    },
  })
  .get('/loyalty/balance/programs/:pid/subscriptions/:cid/balances', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.getSubscriptionBalancesParams,
    query: LoyaltyModel.getSubscriptionBalancesQuery,
    response: {
      200: LoyaltyModel.getSubscriptionBalancesResponse200,
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Balance'],
      summary: 'Get subscription balances',
      description: 'Returns subscription balances',
      operationId: 'getSubscriptionBalances',
    },
  })
  .post('/loyalty/balance/programs/:pid/subscriptions/:cid/balances', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.postLoyaltyBalanceProgramsByPidSubscriptionsByCidBalancesParams,
    body: LoyaltyModel.postLoyaltyBalanceProgramsByPidSubscriptionsByCidBalancesBody,
    response: {
      200: LoyaltyModel.postLoyaltyBalanceProgramsByPidSubscriptionsByCidBalancesResponse200,
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Balance'],
      summary: 'Create subscription balances',
      description: 'Creates a balance for a contact',
      operationId: 'postLoyaltyBalanceProgramsByPidSubscriptionsByCidBalances',
    },
  })
  .get('/loyalty/balance/programs/:pid/transaction-history', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.getLoyaltyBalanceProgramsByPidTransactionHistoryParams,
    query: LoyaltyModel.getLoyaltyBalanceProgramsByPidTransactionHistoryQuery,
    response: {
      200: LoyaltyModel.getLoyaltyBalanceProgramsByPidTransactionHistoryResponse200,
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Balance'],
      summary: 'Get Transaction History API',
      description: 'Returns transaction history',
      operationId: 'getLoyaltyBalanceProgramsByPidTransactionHistory',
    },
  })
  .post('/loyalty/balance/programs/:pid/transactions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.beginTransactionParams,
    body: LoyaltyModel.beginTransactionBody,
    response: {
      200: 'Transaction',
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Balance'],
      summary: 'Create new transaction',
      description: 'Creates new transaction and returns information',
      operationId: 'beginTransaction',
    },
  })
  .post('/loyalty/balance/programs/:pid/transactions/:tid/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.cancelTransactionParams,
    response: {
      200: 'Transaction',
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Balance'],
      summary: 'Cancel transaction',
      description: 'Cancels transaction',
      operationId: 'cancelTransaction',
    },
  })
  .post('/loyalty/balance/programs/:pid/transactions/:tid/complete', ({ params }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.completeTransactionParams,
    response: {
      200: 'Transaction',
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Balance'],
      summary: 'Complete transaction',
      description: 'Completes transaction',
      operationId: 'completeTransaction',
    },
  })
  .get('/loyalty/config/programs', ({ query }) => { throw new Error('Not implemented') }, {
    query: LoyaltyModel.getLPListQuery,
    response: {
      200: LoyaltyModel.getLPListResponse200,
      400: 'ErrorModel',
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Program'],
      summary: 'Get loyalty program list',
      description: 'Returns list of loyalty programs',
      operationId: 'getLPList',
    },
  })
  .post('/loyalty/config/programs', ({ body }) => { throw new Error('Not implemented') }, {
    body: LoyaltyModel.createNewLPBody,
    response: {
      200: 'LoyaltyProgram',
      401: 'ErrorModel',
      403: 'ErrorModel',
      409: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Program'],
      summary: 'Create loyalty program',
      description: 'Creates loyalty program',
      operationId: 'createNewLP',
    },
  })
  .get('/loyalty/config/programs/:pid', ({ params }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.getLoyaltyProgramInfoParams,
    response: {
      200: 'LoyaltyProgram',
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Program'],
      summary: 'Get loyalty program Info',
      description: 'Returns loyalty program',
      operationId: 'getLoyaltyProgramInfo',
    },
  })
  .put('/loyalty/config/programs/:pid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.updateLoyaltyProgramParams,
    body: LoyaltyModel.updateLoyaltyProgramBody,
    response: {
      200: 'LoyaltyProgram',
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      409: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Program'],
      summary: 'Update loyalty program',
      description: 'Updates loyalty program',
      operationId: 'updateLoyaltyProgram',
    },
  })
  .delete('/loyalty/config/programs/:pid', ({ params }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.deleteLoyaltyProgramParams,
    response: {
      204: t.Void(),
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Program'],
      summary: 'Delete Loyalty Program',
      description: 'Deletes Loyalty Program',
      operationId: 'deleteLoyaltyProgram',
    },
  })
  .patch('/loyalty/config/programs/:pid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.partiallyUpdateLoyaltyProgramParams,
    body: LoyaltyModel.partiallyUpdateLoyaltyProgramBody,
    response: {
      200: 'LoyaltyProgram',
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      409: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Program'],
      summary: 'Partially update loyalty program',
      description: 'Partially updates loyalty program',
      operationId: 'partiallyUpdateLoyaltyProgram',
    },
  })
  .get('/loyalty/config/programs/:pid/account-info', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.getParameterSubscriptionInfoParams,
    query: LoyaltyModel.getParameterSubscriptionInfoQuery,
    response: {
      200: LoyaltyModel.getParameterSubscriptionInfoResponse200,
      400: 'ErrorModel',
      401: 'ErrorModel',
      403: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Program'],
      summary: 'Get Subscription Data',
      description:
        'Get Information of balances, tiers, rewards and subscription members for a subscription',
      operationId: 'getParameterSubscriptionInfo',
    },
  })
  .delete('/loyalty/config/programs/:pid/contact/:cid', ({ params }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.deleteContactSubscriptionParams,
    response: {
      204: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Program'],
      summary: 'Delete subscription',
      description: 'Delete subscription for a contact',
      operationId: 'deleteContactSubscription',
    },
  })
  .post('/loyalty/config/programs/:pid/publish', ({ params }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.publishLoyaltyProgramParams,
    response: {
      200: t.Void(),
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Program'],
      summary: 'Publish loyalty program',
      description: 'Publishes loyalty program',
      operationId: 'publishLoyaltyProgram',
    },
  })
  .post('/loyalty/config/programs/:pid/subscription-members', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.subscribeMemberToASubscriptionParams,
    body: LoyaltyModel.subscribeMemberToASubscriptionBody,
    response: {
      200: LoyaltyModel.subscribeMemberToASubscriptionResponse200,
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      409: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Program'],
      summary: 'Create subscription member',
      description: 'Add member to a subscription',
      operationId: 'subscribeMemberToASubscription',
    },
  })
  .delete('/loyalty/config/programs/:pid/subscription-members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.deleteContactMembersParams,
    query: LoyaltyModel.deleteContactMembersQuery,
    response: {
      204: t.Void(),
      400: 'ErrorModel',
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Program'],
      summary: 'Delete subscription member',
      description: 'Deletes member from a subscription',
      operationId: 'deleteContactMembers',
    },
  })
  .post('/loyalty/config/programs/:pid/subscriptions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.subscribeToLoyaltyProgramParams,
    body: LoyaltyModel.subscribeToLoyaltyProgramBody,
    response: {
      200: LoyaltyModel.subscribeToLoyaltyProgramResponse200,
      400: 'ErrorModel',
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Program'],
      summary: 'Create subscription',
      description: 'Subscribes to a loyalty program',
      operationId: 'subscribeToLoyaltyProgram',
    },
  })
  .get('/loyalty/offer/programs/:pid/code-pools/:cpid/codes-count', ({ params }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.getCodeCountParams,
    response: {
      200: LoyaltyModel.getCodeCountResponse200,
      400: 'ErrorModel',
      401: 'ErrorModel',
      403: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reward'],
      summary: 'Get code count',
      description: 'Get code count',
      operationId: 'getCodeCount',
    },
  })
  .get('/loyalty/offer/programs/:pid/offers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.getLoyaltyOfferProgramsByPidOffersParams,
    query: LoyaltyModel.getLoyaltyOfferProgramsByPidOffersQuery,
    response: {
      200: LoyaltyModel.getLoyaltyOfferProgramsByPidOffersResponse200,
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      422: 'ErrorModel',
      424: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reward'],
      summary: 'Get Reward Page API',
      description: 'Returns a reward page',
      operationId: 'getLoyaltyOfferProgramsByPidOffers',
    },
  })
  .post('/loyalty/offer/programs/:pid/offers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.createRewardParams,
    body: LoyaltyModel.createRewardBody,
    response: {
      200: LoyaltyModel.createRewardResponse200,
      401: 'ErrorModel',
      403: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reward'],
      summary: 'Create a reward',
      description: 'Creates a new reward in the loyalty program.',
      operationId: 'createReward',
    },
  })
  .post('/loyalty/offer/programs/:pid/rewards/attribute', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.createVoucherParams,
    body: LoyaltyModel.createVoucherBody,
    response: {
      200: LoyaltyModel.createVoucherResponse200,
      400: LoyaltyModel.createVoucherResponse400,
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reward'],
      summary: 'Create a voucher',
      description: 'Create a voucher and attribute it to a specific membership.',
      operationId: 'createVoucher',
    },
  })
  .post('/loyalty/offer/programs/:pid/rewards/redeem', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.redeemVoucherParams,
    body: LoyaltyModel.redeemVoucherBody,
    response: {
      200: 'Redeem',
      400: 'ErrorModel',
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      412: 'ErrorModel',
      417: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reward'],
      summary: 'Create redeem voucher request',
      description: 'Creates a request to redeem a voucher.',
      operationId: 'redeemVoucher',
    },
  })
  .post('/loyalty/offer/programs/:pid/rewards/redeem/:tid/complete', ({ params }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.completeRedeemTransactionParams,
    response: {
      200: 'Redeem',
      400: 'ErrorModel',
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      412: 'ErrorModel',
      417: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reward'],
      summary: 'Complete redeem voucher request',
      description: 'Completes voucher redeem request.',
      operationId: 'completeRedeemTransaction',
    },
  })
  .delete('/loyalty/offer/programs/:pid/rewards/revoke', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.revokeVouchersParams,
    query: LoyaltyModel.revokeVouchersQuery,
    response: { 204: t.Void(), 404: 'ErrorModel', 500: 'ErrorModel' },
    detail: {
      tags: ['Reward'],
      summary: 'Revoke vouchers',
      description: 'Revoke attributed vouchers.',
      operationId: 'revokeVouchers',
    },
  })
  .post('/loyalty/offer/programs/:pid/rewards/validate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.validateRewardParams,
    body: LoyaltyModel.validateRewardBody,
    response: {
      200: LoyaltyModel.validateRewardResponse200,
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      422: 'ErrorModel',
      424: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reward'],
      summary: 'Validate a reward',
      description: 'Validates a reward.',
      operationId: 'validateReward',
    },
  })
  .get('/loyalty/offer/programs/:pid/rewards/:rid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.getLoyaltyOfferProgramsByPidRewardsByRidParams,
    query: LoyaltyModel.getLoyaltyOfferProgramsByPidRewardsByRidQuery,
    response: {
      200: LoyaltyModel.getLoyaltyOfferProgramsByPidRewardsByRidResponse200,
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      422: 'ErrorModel',
      424: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reward'],
      summary: 'Get reward information',
      description: 'Returns reward information.',
      operationId: 'getLoyaltyOfferProgramsByPidRewardsByRid',
    },
  })
  .get('/loyalty/offer/programs/:pid/vouchers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.getLoyaltyOfferProgramsByPidVouchersParams,
    query: LoyaltyModel.getLoyaltyOfferProgramsByPidVouchersQuery,
    response: {
      200: LoyaltyModel.getLoyaltyOfferProgramsByPidVouchersResponse200,
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reward'],
      summary: 'Get voucher for a contact',
      description: 'Get voucher for a contact',
      operationId: 'getLoyaltyOfferProgramsByPidVouchers',
    },
  })
  .post('/loyalty/tier/programs/:pid/contacts/:cid/tiers/:tid', ({ params }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.addSubscriptionToTierParams,
    response: {
      200: LoyaltyModel.addSubscriptionToTierResponse200,
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      409: 'ErrorModel',
      422: 'ErrorModel',
      424: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tier'],
      summary: 'Assign a tier',
      description: 'Manually assigns a tier to a specific membership.',
      operationId: 'addSubscriptionToTier',
    },
  })
  .get('/loyalty/tier/programs/:pid/tier-groups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.getListOfTierGroupsParams,
    query: LoyaltyModel.getListOfTierGroupsQuery,
    response: {
      200: LoyaltyModel.getListOfTierGroupsResponse200,
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tier'],
      summary: 'List tier groups',
      description: 'Returns the list of tier groups defined within the loyalty program.',
      operationId: 'getListOfTierGroups',
    },
  })
  .post('/loyalty/tier/programs/:pid/tier-groups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.createTierGroupParams,
    body: LoyaltyModel.createTierGroupBody,
    response: {
      200: 'TierGroup',
      400: 'ErrorModel',
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      409: 'ErrorModel',
      422: 'ErrorModel',
    },
    detail: {
      tags: ['Tier'],
      summary: 'Create a tier group',
      description:
        'Creates a new tier group in a loyalty program. *(The changes will take effect with the next publication of the loyalty program)*',
      operationId: 'createTierGroup',
    },
  })
  .get('/loyalty/tier/programs/:pid/tier-groups/:gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.getTierGroupParams,
    query: LoyaltyModel.getTierGroupQuery,
    response: {
      200: 'TierGroup',
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tier'],
      summary: 'Get tier group',
      description: 'Returns tier group information.',
      operationId: 'getTierGroup',
    },
  })
  .put('/loyalty/tier/programs/:pid/tier-groups/:gid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.updateTierGroupParams,
    body: LoyaltyModel.updateTierGroupBody,
    response: {
      200: 'TierGroup',
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tier'],
      summary: 'Update tier group',
      description:
        'Updates a tier group from a loyalty program. *(The changes will take effect with the next publication of the loyalty program)*',
      operationId: 'updateTierGroup',
    },
  })
  .delete('/loyalty/tier/programs/:pid/tier-groups/:gid', ({ params }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.deleteTierGroupParams,
    response: {
      204: LoyaltyModel.deleteTierGroupResponse204,
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      409: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tier'],
      summary: 'Delete tier group',
      description:
        'Deletes a tier group from a loyalty program. *(The changes will take effect with the next publication of the loyalty program)*',
      operationId: 'deleteTierGroup',
    },
  })
  .post('/loyalty/tier/programs/:pid/tier-groups/:gid/tiers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.createTierForTierGroupParams,
    body: LoyaltyModel.createTierForTierGroupBody,
    response: {
      200: 'Tier',
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tier'],
      summary: 'Create a tier',
      description:
        'Creates a new tier in a loyalty program tier group. *(The changes will take effect with the next publication of the loyalty program)*',
      operationId: 'createTierForTierGroup',
    },
  })
  .get('/loyalty/tier/programs/:pid/tiers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.getLoyaltyProgramTierParams,
    query: LoyaltyModel.getLoyaltyProgramTierQuery,
    response: {
      200: LoyaltyModel.getLoyaltyProgramTierResponse200,
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tier'],
      summary: 'List tiers',
      description: 'Returns the list of tiers defined within the loyalty program.',
      operationId: 'getLoyaltyProgramTier',
    },
  })
  .put('/loyalty/tier/programs/:pid/tiers/:tid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.updateTierParams,
    body: LoyaltyModel.updateTierBody,
    response: {
      200: 'Tier',
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tier'],
      summary: 'Update tier',
      description:
        'Modifies an existing tier for the specified tier group *(The changes will take effect with the next publication of the loyalty program)*',
      operationId: 'updateTier',
    },
  })
  .delete('/loyalty/tier/programs/:pid/tiers/:tid', ({ params }) => { throw new Error('Not implemented') }, {
    params: LoyaltyModel.deleteTierParams,
    response: {
      204: LoyaltyModel.deleteTierResponse204,
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Tier'],
      summary: 'Delete tier',
      description:
        'Deletes a tier from a loyalty program tier group. *(The changes will take effect with the next publication of the loyalty program)*',
      operationId: 'deleteTier',
    },
  })
