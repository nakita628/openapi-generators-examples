import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CategoriesGetRequestSchema,
  CategoriesGetResponseSchema,
  PlaidErrorSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            schema: resolver(toStandardSchemaV1(CategoriesGetResponseSchema)),
          },
        },
        description: 'success',
      },
      default: {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) } },
        description: 'Error response.',
      },
    },
    security: [],
    summary: 'Get Categories',
    tags: ['plaid'],
  }),
  validator('json', toStandardSchemaV1(CategoriesGetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
