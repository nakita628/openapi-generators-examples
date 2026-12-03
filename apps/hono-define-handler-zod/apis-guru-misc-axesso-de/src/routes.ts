import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BuyRecommendationResponseSchema = z.object({
  buyRecommendations: z.array(z.string()).exactOptional(),
  numberOfProducts: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  responseMessage: z
    .string()
    .meta({ examples: ['Product successfully found!'] })
    .exactOptional(),
  responseStatus: z
    .string()
    .meta({ examples: ['PRODUCT_FOUND_RESPONSE'] })
    .exactOptional(),
})

export type BuyRecommendationResponse = z.infer<typeof BuyRecommendationResponseSchema>

export const KeywordSearchResponseSchema = z.object({
  domainCode: z
    .string()
    .meta({ examples: ['com'] })
    .exactOptional(),
  foundProducts: z.array(z.string()).exactOptional(),
  keyword: z
    .string()
    .meta({ examples: ['Playstation 4'] })
    .exactOptional(),
  numberOfProducts: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  responseMessage: z
    .string()
    .meta({ examples: ['Product successfully found!'] })
    .exactOptional(),
  responseStatus: z
    .string()
    .meta({ examples: ['PRODUCT_FOUND_RESPONSE'] })
    .exactOptional(),
  sortStrategy: z
    .string()
    .meta({ examples: ['date-desc-rank'] })
    .exactOptional(),
})

export type KeywordSearchResponse = z.infer<typeof KeywordSearchResponseSchema>

export const ProductDetailsResponseSchema = z.object({
  answeredQuestions: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  asin: z
    .string()
    .meta({ examples: ['B077Q3YRP5'] })
    .exactOptional(),
  countReview: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  features: z.array(z.string()).exactOptional(),
  fulfilledBy: z
    .string()
    .meta({ examples: ['Amazon'] })
    .exactOptional(),
  manufacturer: z
    .string()
    .meta({ examples: ['Sony'] })
    .exactOptional(),
  price: z.number().exactOptional(),
  priceSaving: z
    .string()
    .meta({ examples: ['You Save: $59,58 (43%)'] })
    .exactOptional(),
  priceShippingInformation: z
    .string()
    .meta({ examples: ['free'] })
    .exactOptional(),
  prime: z.boolean().exactOptional(),
  productRating: z
    .string()
    .meta({ examples: ['4.4 out of 5 stars'] })
    .exactOptional(),
  productTitle: z
    .string()
    .meta({ examples: ['Playstation 4'] })
    .exactOptional(),
  responseMessage: z
    .string()
    .meta({ examples: ['Product successfully found!'] })
    .exactOptional(),
  responseStatus: z
    .string()
    .meta({ examples: ['PRODUCT_FOUND_RESPONSE'] })
    .exactOptional(),
  retailPrice: z.number().exactOptional(),
  sizeSelection: z.array(z.string()).exactOptional(),
  soldBy: z
    .string()
    .meta({ examples: ['Sony'] })
    .exactOptional(),
  warehouseAvailability: z
    .string()
    .meta({ examples: ['In Stock'] })
    .exactOptional(),
})

export type ProductDetailsResponse = z.infer<typeof ProductDetailsResponseSchema>

export const SortOptionResponseSchema = z.object({
  responseMessage: z
    .string()
    .meta({ examples: ['Product successfully found!'] })
    .exactOptional(),
  responseStatus: z
    .string()
    .meta({ examples: ['PRODUCT_FOUND_RESPONSE'] })
    .exactOptional(),
  resultSize: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  sortOptions: z
    .array(
      z.object({
        order: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        sortName: z
          .string()
          .meta({ examples: ['relevanceblender'] })
          .exactOptional(),
        strategy: z
          .string()
          .meta({ examples: ['AMAZON_FEATURED'] })
          .exactOptional(),
      }),
    )
    .exactOptional(),
})

export type SortOptionResponse = z.infer<typeof SortOptionResponseSchema>

export const getAmzAmazonLookupBuyRecommendationsHandler = defineHandler({
  query: z.object({ url: z.string() }),
  response: BuyRecommendationResponseSchema,
})

export const getAmzAmazonLookupProductHandler = defineHandler({
  query: z.object({ url: z.string(), size: z.string().exactOptional() }),
  response: ProductDetailsResponseSchema,
})

export const getAmzAmazonSearchByKeywordHandler = defineHandler({
  query: z.object({
    keyword: z.string(),
    domainCode: z.string(),
    sortBy: z.string().default('relevanceblender').exactOptional(),
    numberOfProducts: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20)
      .exactOptional(),
  }),
  response: KeywordSearchResponseSchema,
})

export const getAmzSortOptionsHandler = defineHandler({ response: SortOptionResponseSchema })
