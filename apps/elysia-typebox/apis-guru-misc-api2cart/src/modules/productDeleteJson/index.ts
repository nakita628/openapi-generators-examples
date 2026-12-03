import { Elysia } from 'elysia'
import { ProductDeleteJsonModel } from './model'

export const productDeleteJson = new Elysia().delete('/product.delete.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: ProductDeleteJsonModel.ProductDeleteQuery,
  response: { 200: ProductDeleteJsonModel.ProductDeleteResponse200 },
  detail: {
    tags: ['product'],
    description: 'Product delete',
    operationId: 'ProductDelete',
    security: [{ api_key: [], store_key: [] }],
  },
})
