import { Elysia } from 'elysia'
import {
  A2CDateTimeSchema,
  ProductReviewSchema,
  ProductReviewRatingSchema,
} from '../../components/schemas'
import { ProductReviewListJsonModel } from './model'

export const productReviewListJson = new Elysia()
  .model({
    A2CDateTime: A2CDateTimeSchema,
    ProductReview: ProductReviewSchema,
    ProductReviewRating: ProductReviewRatingSchema,
  })
  .get('/product.review.list.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProductReviewListJsonModel.ProductReviewListQuery,
    response: { 200: ProductReviewListJsonModel.ProductReviewListResponse200 },
    detail: {
      tags: ['product'],
      description: 'Get reviews of a specific product.',
      operationId: 'ProductReviewList',
      security: [{ api_key: [], store_key: [] }],
    },
  })
