import { t } from 'elysia'

export const BuyRecommendationResponseSchema = t.Object({
  buyRecommendations: t.Optional(t.Array(t.String())),
  numberOfProducts: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  responseMessage: t.Optional(t.String({ example: 'Product successfully found!' })),
  responseStatus: t.Optional(t.String({ example: 'PRODUCT_FOUND_RESPONSE' })),
})

export const KeywordSearchResponseSchema = t.Object({
  domainCode: t.Optional(t.String({ example: 'com' })),
  foundProducts: t.Optional(t.Array(t.String())),
  keyword: t.Optional(t.String({ example: 'Playstation 4' })),
  numberOfProducts: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  responseMessage: t.Optional(t.String({ example: 'Product successfully found!' })),
  responseStatus: t.Optional(t.String({ example: 'PRODUCT_FOUND_RESPONSE' })),
  sortStrategy: t.Optional(t.String({ example: 'date-desc-rank' })),
})

export const ProductDetailsResponseSchema = t.Object({
  answeredQuestions: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  asin: t.Optional(t.String({ example: 'B077Q3YRP5' })),
  countReview: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  features: t.Optional(t.Array(t.String())),
  fulfilledBy: t.Optional(t.String({ example: 'Amazon' })),
  manufacturer: t.Optional(t.String({ example: 'Sony' })),
  price: t.Optional(t.Number()),
  priceSaving: t.Optional(t.String({ example: 'You Save: $59,58 (43%)' })),
  priceShippingInformation: t.Optional(t.String({ example: 'free' })),
  prime: t.Optional(t.Boolean()),
  productRating: t.Optional(t.String({ example: '4.4 out of 5 stars' })),
  productTitle: t.Optional(t.String({ example: 'Playstation 4' })),
  responseMessage: t.Optional(t.String({ example: 'Product successfully found!' })),
  responseStatus: t.Optional(t.String({ example: 'PRODUCT_FOUND_RESPONSE' })),
  retailPrice: t.Optional(t.Number()),
  sizeSelection: t.Optional(t.Array(t.String())),
  soldBy: t.Optional(t.String({ example: 'Sony' })),
  warehouseAvailability: t.Optional(t.String({ example: 'In Stock' })),
})

export const SortOptionResponseSchema = t.Object({
  responseMessage: t.Optional(t.String({ example: 'Product successfully found!' })),
  responseStatus: t.Optional(t.String({ example: 'PRODUCT_FOUND_RESPONSE' })),
  resultSize: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  sortOptions: t.Optional(
    t.Array(
      t.Object({
        order: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
        sortName: t.Optional(t.String({ example: 'relevanceblender' })),
        strategy: t.Optional(t.String({ example: 'AMAZON_FEATURED' })),
      }),
    ),
  ),
})
