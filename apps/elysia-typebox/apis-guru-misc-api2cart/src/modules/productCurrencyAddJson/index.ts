import { Elysia } from 'elysia'
import { ProductCurrencyAddJsonModel } from './model'

export const productCurrencyAddJson = new Elysia().post(
  '/product.currency.add.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: ProductCurrencyAddJsonModel.ProductCurrencyAddQuery,
    response: { 200: ProductCurrencyAddJsonModel.ProductCurrencyAddResponse200 },
    detail: {
      tags: ['product'],
      description: 'Add currency and/or set default in store',
      operationId: 'ProductCurrencyAdd',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
