import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('query', v.object({ region: ProductCategoryRegionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/trends/keywords/:region/top/:trend_type',
    sValidator(
      'param',
      v.object({ region: TrendsSupportedRegionSchema, trend_type: TrendTypeSchema }),
    ),
    sValidator(
      'query',
      v.object({
        interests: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TrendsL1InterestSchema),
          ),
        ),
        genders: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TrendsGenderFilterSchema),
          ),
        ),
        ages: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TrendsAgeBucketSchema),
          ),
        ),
        include_keywords: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(KeywordListItemsSchema),
              v.minLength(1),
              v.maxLength(50),
            ),
            v.metadata({ examples: [['recipes', 'dessert']] }),
          ),
        ),
        normalize_against_group: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        include_demographics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/trends/product_categories/details',
    sValidator(
      'query',
      v.object({
        product_categories: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ProductCategoryEnumSchema),
          v.minLength(1),
          v.maxLength(20),
        ),
        region: ProductCategoryRegionSchema,
        lookback_window: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', enum: [90, 180, 365, 730] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(90), v.literal(180), v.literal(365), v.literal(730)]),
            ),
            '365',
          ),
          v.metadata({ default: 365 }),
        ),
        engagement_type: v.optional(ProductCategoriesEngagementTypeSchema, 'ENGAGEMENT'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/trends/product_categories/trending',
    sValidator(
      'query',
      v.object({
        region: ProductCategoryRegionSchema,
        verticals: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(VerticalProductCategorySchema),
          ),
        ),
        ages: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AgeTrendsBucketSchema),
          ),
        ),
        genders: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(GenderBucketSchema),
          ),
        ),
        engagement_type: v.optional(ProductCategoriesEngagementTypeSchema, 'ENGAGEMENT'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/trends/topics/featured',
    sValidator(
      'query',
      v.object({ interest: v.optional(InterestsEnumSchema), region: ProductCategoryRegionSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
