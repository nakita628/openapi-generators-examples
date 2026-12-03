import { Elysia } from 'elysia'
import {
  CategoriesGetRequestSchema,
  CategoriesGetResponseSchema,
  CategorySchema,
  PlaidErrorSchema,
  PlaidErrorTypeSchema,
  RequestIDSchema,
} from '../../components/schemas'
import { CategoriesModel } from './model'

export const categories = new Elysia()
  .model({
    CategoriesGetRequest: CategoriesGetRequestSchema,
    CategoriesGetResponse: CategoriesGetResponseSchema,
    Category: CategorySchema,
    PlaidError: PlaidErrorSchema,
    PlaidErrorType: PlaidErrorTypeSchema,
    RequestID: RequestIDSchema,
  })
  .post('/categories/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CategoriesGetRequest',
    response: { 200: 'CategoriesGetResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Get Categories',
      description:
        'Send a request to the `/categories/get` endpoint to get detailed information on categories returned by Plaid. This endpoint does not require authentication.',
      operationId: 'categoriesGet',
    },
  })
