import { Elysia, t } from 'elysia'
import {
  BuyRecommendationResponseSchema,
  KeywordSearchResponseSchema,
  ProductDetailsResponseSchema,
  SortOptionResponseSchema,
} from '../../components/schemas'
import { AmzModel } from './model'

export const amz = new Elysia()
  .model({
    BuyRecommendationResponse: BuyRecommendationResponseSchema,
    KeywordSearchResponse: KeywordSearchResponseSchema,
    ProductDetailsResponse: ProductDetailsResponseSchema,
    SortOptionResponse: SortOptionResponseSchema,
  })
  .get('/amz/amazon-lookup-buy-recommendations', ({ query }) => { throw new Error('Not implemented') }, {
    query: AmzModel.requestBuyRecommendationQuery,
    response: { 200: 'BuyRecommendationResponse', 400: t.Void(), 404: t.Void(), 406: t.Void() },
    detail: {
      tags: ['amz'],
      summary: 'request buy recommendations to a given product',
      operationId: 'requestBuyRecommendation',
    },
  })
  .get('/amz/amazon-lookup-product', ({ query }) => { throw new Error('Not implemented') }, {
    query: AmzModel.requestProductQuery,
    response: { 200: 'ProductDetailsResponse', 400: t.Void(), 404: t.Void(), 406: t.Void() },
    detail: { tags: ['amz'], summary: 'lookup product information', operationId: 'requestProduct' },
  })
  .get('/amz/amazon-search-by-keyword', ({ query }) => { throw new Error('Not implemented') }, {
    query: AmzModel.keywordSearchQuery,
    response: { 200: 'KeywordSearchResponse', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['amz'],
      summary: 'fetch results auf a keyword search on Amazon',
      operationId: 'keywordSearch',
    },
  })
  .get('/amz/sort-options', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SortOptionResponse' },
    detail: {
      tags: ['amz'],
      summary: 'request available sort options to use in keyword search',
      operationId: 'sortOptions',
    },
  })
