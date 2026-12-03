import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AgeTrendsBucketSchema,
  GenderBucketSchema,
  InterestsEnumSchema,
  KeywordListItemsSchema,
  ProductCategoriesEngagementTypeSchema,
  ProductCategoryEnumSchema,
  ProductCategoryRegionSchema,
  TrendTypeSchema,
  TrendsAgeBucketSchema,
  TrendsGenderFilterSchema,
  TrendsL1InterestSchema,
  TrendsSupportedRegionSchema,
  VerticalProductCategorySchema,
} from '../components'

export const trendsHandler = new Hono()
  .get(
    '/trends/editorial_articles',
    sValidator('query', z.object({ region: ProductCategoryRegionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/trends/keywords/:region/top/:trend_type',
    sValidator(
      'param',
      z.object({ region: TrendsSupportedRegionSchema, trend_type: TrendTypeSchema }),
    ),
    sValidator(
      'query',
      z.object({
        interests: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TrendsL1InterestSchema),
          )
          .exactOptional(),
        genders: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TrendsGenderFilterSchema),
          )
          .exactOptional(),
        ages: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TrendsAgeBucketSchema),
          )
          .exactOptional(),
        include_keywords: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(KeywordListItemsSchema).min(1).max(50),
          )
          .meta({ examples: [['recipes', 'dessert']] })
          .exactOptional(),
        normalize_against_group: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .default(50)
          .exactOptional(),
        include_demographics: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/trends/product_categories/details',
    sValidator(
      'query',
      z.object({
        product_categories: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ProductCategoryEnumSchema).min(1).max(20),
        ),
        region: ProductCategoryRegionSchema,
        lookback_window: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.union([z.literal(90), z.literal(180), z.literal(365), z.literal(730)]),
          )
          .default(365)
          .exactOptional(),
        engagement_type:
          ProductCategoriesEngagementTypeSchema.default('ENGAGEMENT').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/trends/product_categories/trending',
    sValidator(
      'query',
      z.object({
        region: ProductCategoryRegionSchema,
        verticals: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(VerticalProductCategorySchema),
          )
          .exactOptional(),
        ages: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AgeTrendsBucketSchema),
          )
          .exactOptional(),
        genders: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(GenderBucketSchema),
          )
          .exactOptional(),
        engagement_type:
          ProductCategoriesEngagementTypeSchema.default('ENGAGEMENT').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/trends/topics/featured',
    sValidator(
      'query',
      z.object({
        interest: InterestsEnumSchema.exactOptional(),
        region: ProductCategoryRegionSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
