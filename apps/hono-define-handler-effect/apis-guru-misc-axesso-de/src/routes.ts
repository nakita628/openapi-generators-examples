import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const BuyRecommendationResponseSchema = Schema.Struct({
  buyRecommendations: Schema.optionalKey(Schema.Array(Schema.String)),
  numberOfProducts: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  responseMessage: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Product successfully found!'] }),
  ),
  responseStatus: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['PRODUCT_FOUND_RESPONSE'] }),
  ),
})

export type BuyRecommendationResponse = Schema.Schema.Type<typeof BuyRecommendationResponseSchema>

export const KeywordSearchResponseSchema = Schema.Struct({
  domainCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['com'] })),
  foundProducts: Schema.optionalKey(Schema.Array(Schema.String)),
  keyword: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Playstation 4'] })),
  numberOfProducts: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  responseMessage: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Product successfully found!'] }),
  ),
  responseStatus: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['PRODUCT_FOUND_RESPONSE'] }),
  ),
  sortStrategy: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['date-desc-rank'] }),
  ),
})

export type KeywordSearchResponse = Schema.Schema.Type<typeof KeywordSearchResponseSchema>

export const ProductDetailsResponseSchema = Schema.Struct({
  answeredQuestions: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  asin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['B077Q3YRP5'] })),
  countReview: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  features: Schema.optionalKey(Schema.Array(Schema.String)),
  fulfilledBy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Amazon'] })),
  manufacturer: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Sony'] })),
  price: Schema.optionalKey(Schema.Number),
  priceSaving: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['You Save: $59,58 (43%)'] }),
  ),
  priceShippingInformation: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['free'] }),
  ),
  prime: Schema.optionalKey(Schema.Boolean),
  productRating: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['4.4 out of 5 stars'] }),
  ),
  productTitle: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Playstation 4'] }),
  ),
  responseMessage: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Product successfully found!'] }),
  ),
  responseStatus: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['PRODUCT_FOUND_RESPONSE'] }),
  ),
  retailPrice: Schema.optionalKey(Schema.Number),
  sizeSelection: Schema.optionalKey(Schema.Array(Schema.String)),
  soldBy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Sony'] })),
  warehouseAvailability: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['In Stock'] }),
  ),
})

export type ProductDetailsResponse = Schema.Schema.Type<typeof ProductDetailsResponseSchema>

export const SortOptionResponseSchema = Schema.Struct({
  responseMessage: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Product successfully found!'] }),
  ),
  responseStatus: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['PRODUCT_FOUND_RESPONSE'] }),
  ),
  resultSize: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  sortOptions: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        order: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        ),
        sortName: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['relevanceblender'] }),
        ),
        strategy: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['AMAZON_FEATURED'] }),
        ),
      }),
    ),
  ),
})

export type SortOptionResponse = Schema.Schema.Type<typeof SortOptionResponseSchema>

export const getAmzAmazonLookupBuyRecommendationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.String })),
  response: Schema.toStandardSchemaV1(BuyRecommendationResponseSchema),
})

export const getAmzAmazonLookupProductHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ url: Schema.String, size: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ProductDetailsResponseSchema),
})

export const getAmzAmazonSearchByKeywordHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      keyword: Schema.String,
      domainCode: Schema.String,
      sortBy: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('relevanceblender')),
      ),
      numberOfProducts: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
    }),
  ),
  response: Schema.toStandardSchemaV1(KeywordSearchResponseSchema),
})

export const getAmzSortOptionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SortOptionResponseSchema),
})
