import { Hono } from 'hono'
import {
  postItvBillinghistoryPlatformHandler,
  putItvCardsPlatformHandler,
  postItvCardsPlatformHandler,
  postItvChangeemailHandler,
  postItvChangemarketingHandler,
  postItvDeleteaccountHandler,
  getItvEntitlementsCurrentHandler,
  getItvEntitlementsHistoryHandler,
  getItvFeatureFlagFeatureHandler,
  postItvGooglepaySubscriptionHandler,
  getItvHadEntitlementsHandler,
  postItvItemsClipsHandler,
  postItvItemsDownloadableHandler,
  getItvItemsummaryExternalIdHandler,
  getItvPageHandler,
  postItvPinauthorizationHandler,
  postItvPlanPlatformHandler,
  getItvPlansPlatformHandler,
  getItvProfileHandler,
  putItvProfileHandler,
  getItvProfileRecommendationListHandler,
  postItvProfiletokenHandler,
  getItvPurchasePlatformHandler,
  postItvPurchasePlatformHandler,
  deleteItvPurchasePlatformHandler,
  postItvPurchasePlatformStrongHandler,
  postItvPurchasePlatformWithofferHandler,
  postItvResubscribePlatformHandler,
  getItvRokuPlansHandler,
  postItvRokuTransactionTransactionidHandler,
  getItvSaveOfferHandler,
  postItvSaveOfferHandler,
  getItvSubscriptionFullpricerenewalHandler,
  getItvSubscriptionStatusPlatformHandler,
  getItvSubscriptionstateHandler,
  getItvUpcominginvoiceHandler,
  putItvUpdateIntentStrongPlatformHandler,
  putItvUpdatePaymentStrongPlatformHandler,
  getItvVoucherPlanIdVoucherIdHandler,
  postItvVoucherPlatformHandler,
} from '../routes'

export const itvHandler = new Hono()
  .post(
    '/itv/billinghistory/:platform',
    postItvBillinghistoryPlatformHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/itv/cards/:platform',
    putItvCardsPlatformHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/itv/cards/:platform',
    postItvCardsPlatformHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/itv/changeemail',
    postItvChangeemailHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/itv/changemarketing',
    postItvChangemarketingHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/itv/deleteaccount',
    postItvDeleteaccountHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/itv/entitlements/current',
    getItvEntitlementsCurrentHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/itv/entitlements/history',
    getItvEntitlementsHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/itv/featureFlag/:feature',
    getItvFeatureFlagFeatureHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/itv/googlepay/subscription',
    postItvGooglepaySubscriptionHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/itv/had/entitlements',
    getItvHadEntitlementsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/itv/items/clips',
    postItvItemsClipsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/itv/items/downloadable',
    postItvItemsDownloadableHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/itv/itemsummary/:externalId',
    getItvItemsummaryExternalIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/itv/page',
    getItvPageHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/itv/pinauthorization',
    postItvPinauthorizationHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/itv/plan/:platform',
    postItvPlanPlatformHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/itv/plans/:platform',
    getItvPlansPlatformHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/itv/profile',
    getItvProfileHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/itv/profile',
    putItvProfileHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/itv/profile/recommendation/list',
    getItvProfileRecommendationListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/itv/profiletoken',
    postItvProfiletokenHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/itv/purchase/:platform',
    getItvPurchasePlatformHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/itv/purchase/:platform',
    postItvPurchasePlatformHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/itv/purchase/:platform',
    deleteItvPurchasePlatformHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/itv/purchase/:platform/strong',
    postItvPurchasePlatformStrongHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/itv/purchase/:platform/withoffer',
    postItvPurchasePlatformWithofferHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/itv/resubscribe/:platform',
    postItvResubscribePlatformHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/itv/roku/plans',
    getItvRokuPlansHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/itv/roku/transaction/:transactionid',
    postItvRokuTransactionTransactionidHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/itv/save-offer',
    getItvSaveOfferHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/itv/save-offer',
    postItvSaveOfferHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/itv/subscription/fullpricerenewal',
    getItvSubscriptionFullpricerenewalHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/itv/subscription/status/:platform',
    getItvSubscriptionStatusPlatformHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/itv/subscriptionstate',
    getItvSubscriptionstateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/itv/upcominginvoice',
    getItvUpcominginvoiceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/itv/updateIntent/strong/:platform',
    putItvUpdateIntentStrongPlatformHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/itv/updatePayment/strong/:platform',
    putItvUpdatePaymentStrongPlatformHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/itv/voucher/:planId/:voucherId',
    getItvVoucherPlanIdVoucherIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/itv/voucher/:platform',
    postItvVoucherPlatformHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
