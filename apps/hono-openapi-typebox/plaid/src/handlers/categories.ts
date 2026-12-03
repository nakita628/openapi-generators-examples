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
    security: [],
    tags: ['plaid'],
    summary: '(Deprecated) Get legacy categories',
    deprecated: true,
    externalDocs: { url: '/api/products/transactions/#categoriesget' },
    operationId: 'categoriesGet',
    description:
      'Send a request to the `/categories/get` endpoint to get detailed information on legacy categories returned by Plaid. This endpoint does not require authentication.\n\nAll implementations are recommended to [use the newer `personal_finance_category` taxonomy](https://plaid.com/docs/transactions/pfc-migration/) instead of the legacy `category` taxonomy supported by this endpoint.',
    responses: {
      '200': {
        description: 'success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CategoriesGetResponseSchema)),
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
          },
        },
      },
      default: {
        description: 'Error response.',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(PlaidErrorSchema)) } },
      },
    },
  }),
  validator('json', toStandardSchemaV1(CategoriesGetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
