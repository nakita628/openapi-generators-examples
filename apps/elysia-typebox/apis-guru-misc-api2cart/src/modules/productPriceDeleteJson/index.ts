import { Elysia } from 'elysia'
import { ProductPriceDeleteJsonModel } from './model'

export const productPriceDeleteJson = new Elysia().delete(
  '/product.price.delete.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: ProductPriceDeleteJsonModel.ProductPriceDeleteQuery,
    response: { 200: ProductPriceDeleteJsonModel.ProductPriceDeleteResponse200 },
    detail: {
      tags: ['product'],
      description: 'Delete some prices of the product',
      operationId: 'ProductPriceDelete',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
