import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AgeTrendsBucketSchema,
  GenderBucketSchema,
  InterestsEnumSchema,
  KeywordListSchema,
  ProductCategoriesEngagementTypeSchema,
  ProductCategoryDetailLookbackWindowSchema,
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
    tbValidator('query', Type.Object({ region: ProductCategoryRegionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/trends/keywords/:region/top/:trend_type',
    tbValidator(
      'param',
      Type.Object({ region: TrendsSupportedRegionSchema, trend_type: TrendTypeSchema }),
    ),
    tbValidator(
      'query',
      Type.Object({
        interests: Type.Optional(Type.Array(TrendsL1InterestSchema)),
        genders: Type.Optional(Type.Array(TrendsGenderFilterSchema)),
        ages: Type.Optional(Type.Array(TrendsAgeBucketSchema)),
        include_keywords: Type.Optional(KeywordListSchema),
        normalize_against_group: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        include_demographics: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/trends/product_categories/details',
    tbValidator(
      'query',
      Type.Object({
        product_categories: Type.Array(ProductCategoryEnumSchema, { minItems: 1, maxItems: 20 }),
        region: ProductCategoryRegionSchema,
        lookback_window: Type.Optional(
          Type.Intersect([ProductCategoryDetailLookbackWindowSchema], { default: 365 }),
        ),
        engagement_type: Type.Optional(
          Type.Intersect([ProductCategoriesEngagementTypeSchema], { default: 'ENGAGEMENT' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/trends/product_categories/trending',
    tbValidator(
      'query',
      Type.Object({
        region: ProductCategoryRegionSchema,
        verticals: Type.Optional(Type.Array(VerticalProductCategorySchema)),
        ages: Type.Optional(Type.Array(AgeTrendsBucketSchema)),
        genders: Type.Optional(Type.Array(GenderBucketSchema)),
        engagement_type: Type.Optional(
          Type.Intersect([ProductCategoriesEngagementTypeSchema], { default: 'ENGAGEMENT' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/trends/topics/featured',
    tbValidator(
      'query',
      Type.Object({
        interest: Type.Optional(InterestsEnumSchema),
        region: ProductCategoryRegionSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
