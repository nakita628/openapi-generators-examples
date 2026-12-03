import { Elysia } from 'elysia'
import {
  ErrorSchema,
  FoodBaseSchema,
  FoodBaseResponseSchema,
  FoodFullSchema,
  FoodFullResponseSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
} from '../../components/schemas'
import { FoodModel } from './model'

export const food = new Elysia()
  .model({
    Error: ErrorSchema,
    FoodBase: FoodBaseSchema,
    FoodBaseResponse: FoodBaseResponseSchema,
    FoodFull: FoodFullSchema,
    FoodFullResponse: FoodFullResponseSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
  })
  .get('/food', ({ query }) => { throw new Error('Not implemented') }, {
    query: FoodModel.getFoodQuery,
    response: { 200: 'FoodFullResponse', default: 'Error' },
    detail: { tags: ['Food'], description: 'Retrival of a single food', operationId: 'getFood' },
  })
  .get('/food/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: FoodModel.getFoodSearchQuery,
    response: { 200: 'FoodBaseResponse', default: 'Error' },
    detail: { tags: ['Food'], description: 'Pagination over foods', operationId: 'getFoodSearch' },
  })
  .post('/food/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: FoodModel.postFoodSearchQuery,
    body: FoodModel.postFoodSearchBody,
    response: { 200: 'FoodBaseResponse' },
    detail: { tags: ['Food'], description: 'Searching foods', operationId: 'postFoodSearch' },
  })
