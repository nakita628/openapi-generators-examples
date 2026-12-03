import { Hono } from 'hono'
import {
  getLoyaltyBalanceProgramsPidActiveBalanceHandler,
  getLoyaltyBalanceProgramsPidBalanceDefinitionsHandler,
  postLoyaltyBalanceProgramsPidBalanceDefinitionsHandler,
  getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidHandler,
  putLoyaltyBalanceProgramsPidBalanceDefinitionsBdidHandler,
  deleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidHandler,
  postLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsHandler,
  getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidHandler,
  putLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidHandler,
  deleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidHandler,
  getLoyaltyBalanceProgramsPidContactBalancesHandler,
  postLoyaltyBalanceProgramsPidCreateOrderHandler,
  getLoyaltyBalanceProgramsPidSubscriptionsCidBalancesHandler,
  postLoyaltyBalanceProgramsPidSubscriptionsCidBalancesHandler,
  getLoyaltyBalanceProgramsPidTransactionHistoryHandler,
  postLoyaltyBalanceProgramsPidTransactionsHandler,
  postLoyaltyBalanceProgramsPidTransactionsTidCancelHandler,
  postLoyaltyBalanceProgramsPidTransactionsTidCompleteHandler,
  getLoyaltyConfigProgramsHandler,
  postLoyaltyConfigProgramsHandler,
  getLoyaltyConfigProgramsPidHandler,
  putLoyaltyConfigProgramsPidHandler,
  deleteLoyaltyConfigProgramsPidHandler,
  patchLoyaltyConfigProgramsPidHandler,
  getLoyaltyConfigProgramsPidAccountInfoHandler,
  deleteLoyaltyConfigProgramsPidContactCidHandler,
  postLoyaltyConfigProgramsPidPublishHandler,
  postLoyaltyConfigProgramsPidSubscriptionMembersHandler,
  deleteLoyaltyConfigProgramsPidSubscriptionMembersHandler,
  postLoyaltyConfigProgramsPidSubscriptionsHandler,
  getLoyaltyOfferProgramsPidCodePoolsCpidCodesCountHandler,
  getLoyaltyOfferProgramsPidOffersHandler,
  postLoyaltyOfferProgramsPidOffersHandler,
  postLoyaltyOfferProgramsPidRewardsAttributeHandler,
  postLoyaltyOfferProgramsPidRewardsRedeemHandler,
  postLoyaltyOfferProgramsPidRewardsRedeemTidCompleteHandler,
  deleteLoyaltyOfferProgramsPidRewardsRevokeHandler,
  postLoyaltyOfferProgramsPidRewardsValidateHandler,
  getLoyaltyOfferProgramsPidRewardsRidHandler,
  getLoyaltyOfferProgramsPidVouchersHandler,
  postLoyaltyTierProgramsPidContactsCidTiersTidHandler,
  getLoyaltyTierProgramsPidTierGroupsHandler,
  postLoyaltyTierProgramsPidTierGroupsHandler,
  getLoyaltyTierProgramsPidTierGroupsGidHandler,
  putLoyaltyTierProgramsPidTierGroupsGidHandler,
  deleteLoyaltyTierProgramsPidTierGroupsGidHandler,
  postLoyaltyTierProgramsPidTierGroupsGidTiersHandler,
  getLoyaltyTierProgramsPidTiersHandler,
  putLoyaltyTierProgramsPidTiersTidHandler,
  deleteLoyaltyTierProgramsPidTiersTidHandler,
} from '../routes'

export const loyaltyHandler = new Hono()
  .get(
    '/loyalty/balance/programs/:pid/active-balance',
    getLoyaltyBalanceProgramsPidActiveBalanceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/loyalty/balance/programs/:pid/balance-definitions',
    getLoyaltyBalanceProgramsPidBalanceDefinitionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/loyalty/balance/programs/:pid/balance-definitions',
    postLoyaltyBalanceProgramsPidBalanceDefinitionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid',
    getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid',
    putLoyaltyBalanceProgramsPidBalanceDefinitionsBdidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid',
    deleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits',
    postLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits/:blid',
    getLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits/:blid',
    putLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/loyalty/balance/programs/:pid/balance-definitions/:bdid/limits/:blid',
    deleteLoyaltyBalanceProgramsPidBalanceDefinitionsBdidLimitsBlidHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/loyalty/balance/programs/:pid/contact-balances',
    getLoyaltyBalanceProgramsPidContactBalancesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/loyalty/balance/programs/:pid/create-order',
    postLoyaltyBalanceProgramsPidCreateOrderHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/loyalty/balance/programs/:pid/subscriptions/:cid/balances',
    getLoyaltyBalanceProgramsPidSubscriptionsCidBalancesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/loyalty/balance/programs/:pid/subscriptions/:cid/balances',
    postLoyaltyBalanceProgramsPidSubscriptionsCidBalancesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/loyalty/balance/programs/:pid/transaction-history',
    getLoyaltyBalanceProgramsPidTransactionHistoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/loyalty/balance/programs/:pid/transactions',
    postLoyaltyBalanceProgramsPidTransactionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/loyalty/balance/programs/:pid/transactions/:tid/cancel',
    postLoyaltyBalanceProgramsPidTransactionsTidCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/loyalty/balance/programs/:pid/transactions/:tid/complete',
    postLoyaltyBalanceProgramsPidTransactionsTidCompleteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/loyalty/config/programs',
    getLoyaltyConfigProgramsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/loyalty/config/programs',
    postLoyaltyConfigProgramsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/loyalty/config/programs/:pid',
    getLoyaltyConfigProgramsPidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/loyalty/config/programs/:pid',
    putLoyaltyConfigProgramsPidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/loyalty/config/programs/:pid',
    deleteLoyaltyConfigProgramsPidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/loyalty/config/programs/:pid',
    patchLoyaltyConfigProgramsPidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/loyalty/config/programs/:pid/account-info',
    getLoyaltyConfigProgramsPidAccountInfoHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/loyalty/config/programs/:pid/contact/:cid',
    deleteLoyaltyConfigProgramsPidContactCidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/loyalty/config/programs/:pid/publish',
    postLoyaltyConfigProgramsPidPublishHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/loyalty/config/programs/:pid/subscription-members',
    postLoyaltyConfigProgramsPidSubscriptionMembersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/loyalty/config/programs/:pid/subscription-members',
    deleteLoyaltyConfigProgramsPidSubscriptionMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/loyalty/config/programs/:pid/subscriptions',
    postLoyaltyConfigProgramsPidSubscriptionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/loyalty/offer/programs/:pid/code-pools/:cpid/codes-count',
    getLoyaltyOfferProgramsPidCodePoolsCpidCodesCountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/loyalty/offer/programs/:pid/offers',
    getLoyaltyOfferProgramsPidOffersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/loyalty/offer/programs/:pid/offers',
    postLoyaltyOfferProgramsPidOffersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/loyalty/offer/programs/:pid/rewards/attribute',
    postLoyaltyOfferProgramsPidRewardsAttributeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/loyalty/offer/programs/:pid/rewards/redeem',
    postLoyaltyOfferProgramsPidRewardsRedeemHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/loyalty/offer/programs/:pid/rewards/redeem/:tid/complete',
    postLoyaltyOfferProgramsPidRewardsRedeemTidCompleteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/loyalty/offer/programs/:pid/rewards/revoke',
    deleteLoyaltyOfferProgramsPidRewardsRevokeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/loyalty/offer/programs/:pid/rewards/validate',
    postLoyaltyOfferProgramsPidRewardsValidateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/loyalty/offer/programs/:pid/rewards/:rid',
    getLoyaltyOfferProgramsPidRewardsRidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/loyalty/offer/programs/:pid/vouchers',
    getLoyaltyOfferProgramsPidVouchersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/loyalty/tier/programs/:pid/contacts/:cid/tiers/:tid',
    postLoyaltyTierProgramsPidContactsCidTiersTidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/loyalty/tier/programs/:pid/tier-groups',
    getLoyaltyTierProgramsPidTierGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/loyalty/tier/programs/:pid/tier-groups',
    postLoyaltyTierProgramsPidTierGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/loyalty/tier/programs/:pid/tier-groups/:gid',
    getLoyaltyTierProgramsPidTierGroupsGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/loyalty/tier/programs/:pid/tier-groups/:gid',
    putLoyaltyTierProgramsPidTierGroupsGidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/loyalty/tier/programs/:pid/tier-groups/:gid',
    deleteLoyaltyTierProgramsPidTierGroupsGidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/loyalty/tier/programs/:pid/tier-groups/:gid/tiers',
    postLoyaltyTierProgramsPidTierGroupsGidTiersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/loyalty/tier/programs/:pid/tiers',
    getLoyaltyTierProgramsPidTiersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/loyalty/tier/programs/:pid/tiers/:tid',
    putLoyaltyTierProgramsPidTiersTidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/loyalty/tier/programs/:pid/tiers/:tid',
    deleteLoyaltyTierProgramsPidTiersTidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
