import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AgeTrendsBucketSchema,
  FeaturedTrendSchema,
  GenderBucketSchema,
  InterestsEnumSchema,
  KeywordListSchema,
  ProductCategoriesEngagementTypeSchema,
  ProductCategoryDetailLookbackWindowSchema,
  ProductCategoryDetailsSchema,
  ProductCategoryEnumSchema,
  ProductCategoryRegionSchema,
  TrendTypeSchema,
  TrendingKeywordsResponseSchema,
  TrendingProductCategorySchema,
  TrendsAgeBucketSchema,
  TrendsEditorialSchema,
  TrendsGenderFilterSchema,
  TrendsL1InterestSchema,
  TrendsSupportedRegionSchema,
  VerticalProductCategorySchema,
} from '../components'

const t = initTRPC.create()

export const trendsRouter = t.router({
  getTrendsEditorialArticles: t.procedure
    .input(type({ region: ProductCategoryRegionSchema }))
    .output(type(TrendsEditorialSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrendsKeywordsRegionTopTrendType: t.procedure
    .input(
      type({
        region: TrendsSupportedRegionSchema,
        trend_type: TrendTypeSchema,
        'interests?': type(TrendsL1InterestSchema).array(),
        'genders?': type(TrendsGenderFilterSchema).array(),
        'ages?': type(TrendsAgeBucketSchema).array(),
        'include_keywords?': KeywordListSchema,
        'normalize_against_group?': 'boolean',
        'limit?': 'number.integer >= 1 & number.integer <= 50',
        'include_demographics?': 'boolean',
      }),
    )
    .output(TrendingKeywordsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrendsProductCategoriesDetails: t.procedure
    .input(
      type({
        product_categories: type(type(ProductCategoryEnumSchema).array()).and(
          type('1 <= unknown[] <= 20'),
        ),
        region: ProductCategoryRegionSchema,
        'lookback_window?': ProductCategoryDetailLookbackWindowSchema,
        'engagement_type?': ProductCategoriesEngagementTypeSchema,
      }),
    )
    .output(type(ProductCategoryDetailsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrendsProductCategoriesTrending: t.procedure
    .input(
      type({
        region: ProductCategoryRegionSchema,
        'verticals?': type(VerticalProductCategorySchema).array(),
        'ages?': type(AgeTrendsBucketSchema).array(),
        'genders?': type(GenderBucketSchema).array(),
        'engagement_type?': ProductCategoriesEngagementTypeSchema,
      }),
    )
    .output(type(TrendingProductCategorySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrendsTopicsFeatured: t.procedure
    .input(type({ 'interest?': InterestsEnumSchema, region: ProductCategoryRegionSchema }))
    .output(type(FeaturedTrendSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
