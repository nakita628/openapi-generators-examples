import { Type, type Static } from 'typebox'

export const BuyRecommendationResponseSchema = Type.Object(
  {
    buyRecommendations: Type.Optional(Type.Array(Type.String())),
    numberOfProducts: Type.Optional(Type.Integer()),
    responseMessage: Type.Optional(Type.String({ examples: ['Product successfully found!'] })),
    responseStatus: Type.Optional(Type.String({ examples: ['PRODUCT_FOUND_RESPONSE'] })),
  },
  { ref: 'BuyRecommendationResponse' },
)

export type BuyRecommendationResponse = Static<typeof BuyRecommendationResponseSchema>

export const KeywordSearchResponseSchema = Type.Object(
  {
    domainCode: Type.Optional(Type.String({ examples: ['com'] })),
    foundProducts: Type.Optional(Type.Array(Type.String())),
    keyword: Type.Optional(Type.String({ examples: ['Playstation 4'] })),
    numberOfProducts: Type.Optional(Type.Integer()),
    responseMessage: Type.Optional(Type.String({ examples: ['Product successfully found!'] })),
    responseStatus: Type.Optional(Type.String({ examples: ['PRODUCT_FOUND_RESPONSE'] })),
    sortStrategy: Type.Optional(Type.String({ examples: ['date-desc-rank'] })),
  },
  { ref: 'KeywordSearchResponse' },
)

export type KeywordSearchResponse = Static<typeof KeywordSearchResponseSchema>

export const ProductDetailsResponseSchema = Type.Object(
  {
    answeredQuestions: Type.Optional(Type.Integer()),
    asin: Type.Optional(Type.String({ examples: ['B077Q3YRP5'] })),
    countReview: Type.Optional(Type.Integer()),
    features: Type.Optional(Type.Array(Type.String())),
    fulfilledBy: Type.Optional(Type.String({ examples: ['Amazon'] })),
    manufacturer: Type.Optional(Type.String({ examples: ['Sony'] })),
    price: Type.Optional(Type.Number()),
    priceSaving: Type.Optional(Type.String({ examples: ['You Save: $59,58 (43%)'] })),
    priceShippingInformation: Type.Optional(Type.String({ examples: ['free'] })),
    prime: Type.Optional(Type.Boolean()),
    productRating: Type.Optional(Type.String({ examples: ['4.4 out of 5 stars'] })),
    productTitle: Type.Optional(Type.String({ examples: ['Playstation 4'] })),
    responseMessage: Type.Optional(Type.String({ examples: ['Product successfully found!'] })),
    responseStatus: Type.Optional(Type.String({ examples: ['PRODUCT_FOUND_RESPONSE'] })),
    retailPrice: Type.Optional(Type.Number()),
    sizeSelection: Type.Optional(Type.Array(Type.String())),
    soldBy: Type.Optional(Type.String({ examples: ['Sony'] })),
    warehouseAvailability: Type.Optional(Type.String({ examples: ['In Stock'] })),
  },
  { ref: 'ProductDetailsResponse' },
)

export type ProductDetailsResponse = Static<typeof ProductDetailsResponseSchema>

export const SortOptionResponseSchema = Type.Object(
  {
    responseMessage: Type.Optional(Type.String({ examples: ['Product successfully found!'] })),
    responseStatus: Type.Optional(Type.String({ examples: ['PRODUCT_FOUND_RESPONSE'] })),
    resultSize: Type.Optional(Type.Integer()),
    sortOptions: Type.Optional(
      Type.Array(
        Type.Object({
          order: Type.Optional(Type.Integer()),
          sortName: Type.Optional(Type.String({ examples: ['relevanceblender'] })),
          strategy: Type.Optional(Type.String({ examples: ['AMAZON_FEATURED'] })),
        }),
      ),
    ),
  },
  { ref: 'SortOptionResponse' },
)

export type SortOptionResponse = Static<typeof SortOptionResponseSchema>
