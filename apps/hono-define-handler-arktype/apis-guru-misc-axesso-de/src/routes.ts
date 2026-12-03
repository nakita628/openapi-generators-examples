import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const BuyRecommendationResponseSchema = type({
  'buyRecommendations?': 'string[]',
  'numberOfProducts?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'responseMessage?': 'string',
  'responseStatus?': 'string',
})

export type BuyRecommendationResponse = typeof BuyRecommendationResponseSchema.infer

export const KeywordSearchResponseSchema = type({
  'domainCode?': 'string',
  'foundProducts?': 'string[]',
  'keyword?': 'string',
  'numberOfProducts?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'responseMessage?': 'string',
  'responseStatus?': 'string',
  'sortStrategy?': 'string',
})

export type KeywordSearchResponse = typeof KeywordSearchResponseSchema.infer

export const ProductDetailsResponseSchema = type({
  'answeredQuestions?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'asin?': 'string',
  'countReview?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'features?': 'string[]',
  'fulfilledBy?': 'string',
  'manufacturer?': 'string',
  'price?': 'number',
  'priceSaving?': 'string',
  'priceShippingInformation?': 'string',
  'prime?': 'boolean',
  'productRating?': 'string',
  'productTitle?': 'string',
  'responseMessage?': 'string',
  'responseStatus?': 'string',
  'retailPrice?': 'number',
  'sizeSelection?': 'string[]',
  'soldBy?': 'string',
  'warehouseAvailability?': 'string',
})

export type ProductDetailsResponse = typeof ProductDetailsResponseSchema.infer

export const SortOptionResponseSchema = type({
  'responseMessage?': 'string',
  'responseStatus?': 'string',
  'resultSize?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'sortOptions?': type(
    type({
      'order?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sortName?': 'string',
      'strategy?': 'string',
    }),
  ).array(),
})

export type SortOptionResponse = typeof SortOptionResponseSchema.infer

export const getAmzAmazonLookupBuyRecommendationsHandler = defineHandler({
  query: { '~standard': type({ url: 'string' })['~standard'] },
  response: { '~standard': BuyRecommendationResponseSchema['~standard'] },
})

export const getAmzAmazonLookupProductHandler = defineHandler({
  query: { '~standard': type({ url: 'string', 'size?': 'string' })['~standard'] },
  response: { '~standard': ProductDetailsResponseSchema['~standard'] },
})

export const getAmzAmazonSearchByKeywordHandler = defineHandler({
  query: {
    '~standard': type({
      keyword: 'string',
      domainCode: 'string',
      'sortBy?': 'string',
      'numberOfProducts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': KeywordSearchResponseSchema['~standard'] },
})

export const getAmzSortOptionsHandler = defineHandler({
  response: { '~standard': SortOptionResponseSchema['~standard'] },
})
