import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ region: ProductCategoryRegionSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/trends/keywords/:region/top/:trend_type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ region: TrendsSupportedRegionSchema, trend_type: TrendTypeSchema }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          interests: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TrendsL1InterestSchema)),
            ),
          ),
          genders: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TrendsGenderFilterSchema)),
            ),
          ),
          ages: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TrendsAgeBucketSchema)),
            ),
          ),
          include_keywords: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(KeywordListItemsSchema).check(
                  Schema.isMinLength(1),
                  Schema.isMaxLength(50),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [['recipes', 'dessert']] }),
          ),
          normalize_against_group: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          include_demographics: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/trends/product_categories/details',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          product_categories: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(ProductCategoryEnumSchema).check(
                Schema.isMinLength(1),
                Schema.isMaxLength(20),
              ),
            ),
          ),
          region: ProductCategoryRegionSchema,
          lookback_window: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([90, 180, 365, 730])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(365))),
          engagement_type: ProductCategoriesEngagementTypeSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ENGAGEMENT')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/trends/product_categories/trending',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          region: ProductCategoryRegionSchema,
          verticals: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(VerticalProductCategorySchema)),
            ),
          ),
          ages: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(AgeTrendsBucketSchema)),
            ),
          ),
          genders: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(GenderBucketSchema)),
            ),
          ),
          engagement_type: ProductCategoriesEngagementTypeSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ENGAGEMENT')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/trends/topics/featured',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          interest: Schema.optionalKey(InterestsEnumSchema),
          region: ProductCategoryRegionSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
