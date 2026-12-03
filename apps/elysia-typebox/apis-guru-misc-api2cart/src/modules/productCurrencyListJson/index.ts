import { Elysia } from 'elysia'
import { CurrencySchema } from '../../components/schemas'
import { ProductCurrencyListJsonModel } from './model'

export const productCurrencyListJson = new Elysia()
  .model({ Currency: CurrencySchema })
  .get('/product.currency.list.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProductCurrencyListJsonModel.ProductCurrencyListQuery,
    response: { 200: ProductCurrencyListJsonModel.ProductCurrencyListResponse200 },
    detail: {
      tags: ['product'],
      description: 'Get list of currencies',
      operationId: 'ProductCurrencyList',
      security: [{ api_key: [], store_key: [] }],
    },
  })
