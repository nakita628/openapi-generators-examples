import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CategoriesGetRequestSchema,
  CategoriesGetResponseSchema,
  PlaidErrorSchema,
} from '../components'

export const categoriesHandler = new Hono().post(
  '/categories/get',
  describeRoute({
    description:
      'Send a request to the `/categories/get` endpoint to get detailed information on categories returned by Plaid. This endpoint does not require authentication.',
    externalDocs: { url: '/api/products/transactions/#categoriesget' },
    operationId: 'categoriesGet',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'example-1': {
                value: {
                  categories: [
                    { category_id: '10000000', group: 'special', hierarchy: ['Bank Fees'] },
                    {
                      category_id: '10001000',
                      group: 'special',
                      hierarchy: ['Bank Fees', 'Overdraft'],
                    },
                    {
                      category_id: '12001000',
                      group: 'place',
                      hierarchy: ['Community', 'Animal Shelter'],
                    },
                  ],
                  request_id: 'ixTBLZGvhD4NnmB',
                },
              },
            },
            schema: resolver(Schema.toStandardSchemaV1(CategoriesGetResponseSchema)),
          },
        },
        description: 'success',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(PlaidErrorSchema)) },
        },
        description: 'Error response.',
      },
    },
    security: [],
    summary: 'Get Categories',
    tags: ['plaid'],
  }),
  validator('json', Schema.toStandardSchemaV1(CategoriesGetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
