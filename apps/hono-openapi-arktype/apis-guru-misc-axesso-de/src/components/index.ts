import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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
}).configure({ ref: 'BuyRecommendationResponse' })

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
}).configure({ ref: 'KeywordSearchResponse' })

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
}).configure({ ref: 'ProductDetailsResponse' })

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
}).configure({ ref: 'SortOptionResponse' })

export type SortOptionResponse = typeof SortOptionResponseSchema.infer
