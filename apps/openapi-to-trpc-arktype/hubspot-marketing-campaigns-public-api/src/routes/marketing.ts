import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BatchInputPublicCampaignBatchUpdateItemSchema,
  BatchInputPublicCampaignDeleteInputSchema,
  BatchInputPublicCampaignInputSchema,
  BatchResponsePublicCampaignSchema,
  BatchResponsePublicCampaignWithAssetsSchema,
  CollectionResponseContactReferenceForwardPagingSchema,
  CollectionResponsePublicCampaignAssetForwardPagingSchema,
  CollectionResponseStringNoPagingSchema,
  CollectionResponseWithTotalPublicCampaignSchema,
  MetricsCountersSchema,
  PublicBudgetItemSchema,
  PublicBudgetTotalsSchema,
  PublicCampaignCloneInputSchema,
  PublicCampaignCloneResponseSchema,
  PublicCampaignInputSchema,
  PublicCampaignReadInputSchema,
  PublicCampaignSchema,
  PublicCampaignWithAssetsSchema,
  PublicSpendItemSchema,
  RevenueAttributionAggregateSchema,
} from '../components'

const t = initTRPC.create()

export const marketingRouter = t.router({
  getMarketingCampaigns202609: t.procedure
    .input(
      type({
        'after?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string',
        'properties?': 'string[]',
        'sort?': 'string',
      }),
    )
    .output(CollectionResponseWithTotalPublicCampaignSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingCampaigns202609: t.procedure
    .input(PublicCampaignInputSchema)
    .output(PublicCampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609AssetTypes: t.procedure
    .output(CollectionResponseStringNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingCampaigns202609BatchArchive: t.procedure
    .input(BatchInputPublicCampaignDeleteInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingCampaigns202609BatchCreate: t.procedure
    .input(BatchInputPublicCampaignInputSchema)
    .output(BatchResponsePublicCampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingCampaigns202609BatchRead: t.procedure
    .input(
      type({
        'endDate?': 'string',
        'properties?': 'string[]',
        'startDate?': 'string',
        inputs: type(PublicCampaignReadInputSchema)
          .array()
          .describe(
            'An array of PublicCampaignReadInput objects, each containing the ID of a campaign to be read. This property is required.',
          ),
      }),
    )
    .output(BatchResponsePublicCampaignWithAssetsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingCampaigns202609BatchUpdate: t.procedure
    .input(BatchInputPublicCampaignBatchUpdateItemSchema)
    .output(BatchResponsePublicCampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingCampaigns202609Clone: t.procedure
    .input(PublicCampaignCloneInputSchema)
    .output(PublicCampaignCloneResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CloneAssetTypes: t.procedure
    .output(CollectionResponseStringNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CloneCampaignGuidStatus: t.procedure
    .input(type({ campaignGuid: 'string' }))
    .output(PublicCampaignCloneResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CampaignGuid: t.procedure
    .input(
      type({
        campaignGuid: 'string',
        'endDate?': 'string',
        'properties?': 'string[]',
        'startDate?': 'string',
      }),
    )
    .output(PublicCampaignWithAssetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingCampaigns202609CampaignGuid: t.procedure
    .input(type({ campaignGuid: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMarketingCampaigns202609CampaignGuid: t.procedure
    .input(
      type({
        campaignGuid: 'string',
        properties: type({ '[string]': 'string' }).describe(
          "An object containing key-value pairs where each key is a property name and each value is a string representing the property's value. This object holds the various attributes of the campaign.",
        ),
      }),
    )
    .output(PublicCampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CampaignGuidAssetsAssetType: t.procedure
    .input(
      type({
        assetType: 'string',
        campaignGuid: 'string',
        'after?': 'string',
        'endDate?': 'string',
        'limit?': 'string',
        'startDate?': 'string',
      }),
    )
    .output(CollectionResponsePublicCampaignAssetForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetId: t.procedure
    .input(type({ assetId: 'string', assetType: 'string', campaignGuid: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingCampaigns202609CampaignGuidAssetsAssetTypeAssetId: t.procedure
    .input(type({ assetId: 'string', assetType: 'string', campaignGuid: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingCampaigns202609CampaignGuidBudget: t.procedure
    .input(
      type({
        campaignGuid: 'string',
        amount: type('number').describe(
          'The monetary value of the budget item, represented as a number.',
        ),
        'description?': type('string').describe(
          'A string providing additional details about the budget item.',
        ),
        name: type('string').describe(
          'The name of the budget item. It is a string that identifies the budget item.',
        ),
        order: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'An integer indicating the order or sequence of the budget item.',
        ),
      }),
    )
    .output(PublicBudgetItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CampaignGuidBudgetTotals: t.procedure
    .input(type({ campaignGuid: 'string' }))
    .output(PublicBudgetTotalsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CampaignGuidBudgetBudgetId: t.procedure
    .input(
      type({
        budgetId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        campaignGuid: 'string',
      }),
    )
    .output(PublicBudgetItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingCampaigns202609CampaignGuidBudgetBudgetId: t.procedure
    .input(
      type({
        budgetId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        campaignGuid: 'string',
        amount: type('number').describe(
          'The monetary value of the budget item, represented as a number.',
        ),
        'description?': type('string').describe(
          'A string providing additional details about the budget item.',
        ),
        name: type('string').describe(
          'The name of the budget item. It is a string that identifies the budget item.',
        ),
        order: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'An integer indicating the order or sequence of the budget item.',
        ),
      }),
    )
    .output(PublicBudgetItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingCampaigns202609CampaignGuidBudgetBudgetId: t.procedure
    .input(
      type({
        budgetId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        campaignGuid: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CampaignGuidReportsContactsContactType: t.procedure
    .input(
      type({
        campaignGuid: 'string',
        contactType: 'string',
        'after?': 'string',
        'endDate?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'startDate?': 'string',
      }),
    )
    .output(CollectionResponseContactReferenceForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CampaignGuidReportsMetrics: t.procedure
    .input(type({ campaignGuid: 'string', 'endDate?': 'string', 'startDate?': 'string' }))
    .output(MetricsCountersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CampaignGuidReportsRevenue: t.procedure
    .input(
      type({
        campaignGuid: 'string',
        'attributionModel?': 'string',
        'endDate?': 'string',
        'startDate?': 'string',
      }),
    )
    .output(RevenueAttributionAggregateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingCampaigns202609CampaignGuidSpend: t.procedure
    .input(
      type({
        campaignGuid: 'string',
        amount: type('number').describe(
          'The monetary value of the spend item, represented as a number.',
        ),
        'description?': type('string').describe(
          'A string providing additional details or context about the spend item.',
        ),
        name: type('string').describe('The name of the spend item, represented as a string.'),
        order: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'An integer indicating the order or sequence of the spend item within a list.',
        ),
      }),
    )
    .output(PublicSpendItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingCampaigns202609CampaignGuidSpendSpendId: t.procedure
    .input(
      type({
        campaignGuid: 'string',
        spendId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(PublicSpendItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingCampaigns202609CampaignGuidSpendSpendId: t.procedure
    .input(
      type({
        campaignGuid: 'string',
        spendId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        amount: type('number').describe(
          'The monetary value of the spend item, represented as a number.',
        ),
        'description?': type('string').describe(
          'A string providing additional details or context about the spend item.',
        ),
        name: type('string').describe('The name of the spend item, represented as a string.'),
        order: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'An integer indicating the order or sequence of the spend item within a list.',
        ),
      }),
    )
    .output(PublicSpendItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingCampaigns202609CampaignGuidSpendSpendId: t.procedure
    .input(
      type({
        campaignGuid: 'string',
        spendId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
