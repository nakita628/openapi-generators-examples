import { Hono } from 'hono'
import {
  getMarketingCampaigns202609Handler,
  postMarketingCampaigns202609Handler,
  getMarketingCampaigns202609AssetTypesHandler,
  postMarketingCampaigns202609BatchArchiveHandler,
  postMarketingCampaigns202609BatchCreateHandler,
  postMarketingCampaigns202609BatchReadHandler,
  postMarketingCampaigns202609BatchUpdateHandler,
  postMarketingCampaigns202609CloneHandler,
  getMarketingCampaigns202609CloneAssetTypesHandler,
  getMarketingCampaigns202609CloneCampaignGuidStatusHandler,
  getMarketingCampaigns202609CampaignGuidHandler,
  deleteMarketingCampaigns202609CampaignGuidHandler,
  patchMarketingCampaigns202609CampaignGuidHandler,
  getMarketingCampaigns202609CampaignGuidAssetsAssetTypeHandler,
  putMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetIdHandler,
  deleteMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetIdHandler,
  postMarketingCampaigns202609CampaignGuidBudgetHandler,
  getMarketingCampaigns202609CampaignGuidBudgetTotalsHandler,
  getMarketingCampaigns202609CampaignGuidBudgetBudgetIdHandler,
  putMarketingCampaigns202609CampaignGuidBudgetBudgetIdHandler,
  deleteMarketingCampaigns202609CampaignGuidBudgetBudgetIdHandler,
  getMarketingCampaigns202609CampaignGuidReportsContactsContactTypeHandler,
  getMarketingCampaigns202609CampaignGuidReportsMetricsHandler,
  getMarketingCampaigns202609CampaignGuidReportsRevenueHandler,
  postMarketingCampaigns202609CampaignGuidSpendHandler,
  getMarketingCampaigns202609CampaignGuidSpendSpendIdHandler,
  putMarketingCampaigns202609CampaignGuidSpendSpendIdHandler,
  deleteMarketingCampaigns202609CampaignGuidSpendSpendIdHandler,
} from '../routes'

export const marketingHandler = new Hono()
  .get(
    '/marketing/campaigns/2026-09',
    getMarketingCampaigns202609Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/campaigns/2026-09',
    postMarketingCampaigns202609Handler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/campaigns/2026-09/asset-types',
    getMarketingCampaigns202609AssetTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/campaigns/2026-09/batch/archive',
    postMarketingCampaigns202609BatchArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/campaigns/2026-09/batch/create',
    postMarketingCampaigns202609BatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/campaigns/2026-09/batch/read',
    postMarketingCampaigns202609BatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/campaigns/2026-09/batch/update',
    postMarketingCampaigns202609BatchUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/campaigns/2026-09/clone',
    postMarketingCampaigns202609CloneHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/campaigns/2026-09/clone/asset-types',
    getMarketingCampaigns202609CloneAssetTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/campaigns/2026-09/clone/:campaignGuid/status',
    getMarketingCampaigns202609CloneCampaignGuidStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid',
    getMarketingCampaigns202609CampaignGuidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/marketing/campaigns/2026-09/:campaignGuid',
    deleteMarketingCampaigns202609CampaignGuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/marketing/campaigns/2026-09/:campaignGuid',
    patchMarketingCampaigns202609CampaignGuidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/assets/:assetType',
    getMarketingCampaigns202609CampaignGuidAssetsAssetTypeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/marketing/campaigns/2026-09/:campaignGuid/assets/:assetType/:assetId',
    putMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/marketing/campaigns/2026-09/:campaignGuid/assets/:assetType/:assetId',
    deleteMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/marketing/campaigns/2026-09/:campaignGuid/budget',
    postMarketingCampaigns202609CampaignGuidBudgetHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/budget/totals',
    getMarketingCampaigns202609CampaignGuidBudgetTotalsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/budget/:budgetId',
    getMarketingCampaigns202609CampaignGuidBudgetBudgetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/marketing/campaigns/2026-09/:campaignGuid/budget/:budgetId',
    putMarketingCampaigns202609CampaignGuidBudgetBudgetIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/marketing/campaigns/2026-09/:campaignGuid/budget/:budgetId',
    deleteMarketingCampaigns202609CampaignGuidBudgetBudgetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/reports/contacts/:contactType',
    getMarketingCampaigns202609CampaignGuidReportsContactsContactTypeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/reports/metrics',
    getMarketingCampaigns202609CampaignGuidReportsMetricsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/reports/revenue',
    getMarketingCampaigns202609CampaignGuidReportsRevenueHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/marketing/campaigns/2026-09/:campaignGuid/spend',
    postMarketingCampaigns202609CampaignGuidSpendHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/marketing/campaigns/2026-09/:campaignGuid/spend/:spendId',
    getMarketingCampaigns202609CampaignGuidSpendSpendIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/marketing/campaigns/2026-09/:campaignGuid/spend/:spendId',
    putMarketingCampaigns202609CampaignGuidSpendSpendIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/marketing/campaigns/2026-09/:campaignGuid/spend/:spendId',
    deleteMarketingCampaigns202609CampaignGuidSpendSpendIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
