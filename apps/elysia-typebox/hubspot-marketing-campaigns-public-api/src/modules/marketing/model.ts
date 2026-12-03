import { t, type UnwrapSchema } from 'elysia'

export const MarketingModel = {
  getMarketingCampaigns202609Query: t.Object({
    after: t.Optional(t.String({ example: null })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    name: t.Optional(t.String({ example: null })),
    properties: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    sort: t.Optional(t.String({ example: null })),
  }),
  postMarketingCampaigns202609BatchReadQuery: t.Object({
    endDate: t.Optional(t.String({ example: null })),
    properties: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    startDate: t.Optional(t.String({ example: null })),
  }),
  getMarketingCampaigns202609CloneCampaignGuidStatusMarketingCampaigns202609BetaCloneCampaignGuidStatusParams:
    t.Object({ campaignGuid: t.String({ example: null }) }),
  getMarketingCampaigns202609CampaignGuidParams: t.Object({
    campaignGuid: t.String({ example: null }),
  }),
  getMarketingCampaigns202609CampaignGuidQuery: t.Object({
    endDate: t.Optional(t.String({ example: null })),
    properties: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    startDate: t.Optional(t.String({ example: null })),
  }),
  deleteMarketingCampaigns202609CampaignGuidParams: t.Object({
    campaignGuid: t.String({ example: null }),
  }),
  patchMarketingCampaigns202609CampaignGuidParams: t.Object({
    campaignGuid: t.String({ example: null }),
  }),
  getMarketingCampaigns202609CampaignGuidAssetsAssetTypeParams: t.Object({
    assetType: t.String({ example: null }),
    campaignGuid: t.String({ example: null }),
  }),
  getMarketingCampaigns202609CampaignGuidAssetsAssetTypeQuery: t.Object({
    after: t.Optional(t.String({ example: null })),
    endDate: t.Optional(t.String({ example: null })),
    limit: t.Optional(t.String({ example: null })),
    startDate: t.Optional(t.String({ example: null })),
  }),
  putMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetIdParams: t.Object({
    assetId: t.String({ example: null }),
    assetType: t.String({ example: null }),
    campaignGuid: t.String({ example: null }),
  }),
  deleteMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetIdParams: t.Object({
    assetId: t.String({ example: null }),
    assetType: t.String({ example: null }),
    campaignGuid: t.String({ example: null }),
  }),
  postMarketingCampaigns202609CampaignGuidBudgetParams: t.Object({
    campaignGuid: t.String({ example: null }),
  }),
  getMarketingCampaigns202609CampaignGuidBudgetTotalsParams: t.Object({
    campaignGuid: t.String({ example: null }),
  }),
  getMarketingCampaigns202609CampaignGuidBudgetBudgetIdParams: t.Object({
    budgetId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    campaignGuid: t.String({ example: null }),
  }),
  putMarketingCampaigns202609CampaignGuidBudgetBudgetIdParams: t.Object({
    budgetId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    campaignGuid: t.String({ example: null }),
  }),
  deleteMarketingCampaigns202609CampaignGuidBudgetBudgetIdParams: t.Object({
    budgetId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    campaignGuid: t.String({ example: null }),
  }),
  getMarketingCampaigns202609CampaignGuidReportsContactsContactTypeParams: t.Object({
    campaignGuid: t.String({ example: null }),
    contactType: t.String({ example: null }),
  }),
  getMarketingCampaigns202609CampaignGuidReportsContactsContactTypeQuery: t.Object({
    after: t.Optional(t.String({ example: null })),
    endDate: t.Optional(t.String({ example: null })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    startDate: t.Optional(t.String({ example: null })),
  }),
  getMarketingCampaigns202609CampaignGuidReportsMetricsParams: t.Object({
    campaignGuid: t.String({ example: null }),
  }),
  getMarketingCampaigns202609CampaignGuidReportsMetricsQuery: t.Object({
    endDate: t.Optional(t.String({ example: null })),
    startDate: t.Optional(t.String({ example: null })),
  }),
  getMarketingCampaigns202609CampaignGuidReportsRevenueParams: t.Object({
    campaignGuid: t.String({ example: null }),
  }),
  getMarketingCampaigns202609CampaignGuidReportsRevenueQuery: t.Object({
    attributionModel: t.Optional(t.String({ example: null })),
    endDate: t.Optional(t.String({ example: null })),
    startDate: t.Optional(t.String({ example: null })),
  }),
  postMarketingCampaigns202609CampaignGuidSpendParams: t.Object({
    campaignGuid: t.String({ example: null }),
  }),
  getMarketingCampaigns202609CampaignGuidSpendSpendIdParams: t.Object({
    campaignGuid: t.String({ example: null }),
    spendId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
  putMarketingCampaigns202609CampaignGuidSpendSpendIdParams: t.Object({
    campaignGuid: t.String({ example: null }),
    spendId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
  deleteMarketingCampaigns202609CampaignGuidSpendSpendIdParams: t.Object({
    campaignGuid: t.String({ example: null }),
    spendId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
} as const

export type MarketingModel = {
  [k in keyof typeof MarketingModel]: UnwrapSchema<(typeof MarketingModel)[k]>
}
