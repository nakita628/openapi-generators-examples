import { Elysia } from 'elysia'
import { ProductManufacturerAddJsonModel } from './model'

export const productManufacturerAddJson = new Elysia().post(
  '/product.manufacturer.add.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: ProductManufacturerAddJsonModel.ProductManufacturerAddQuery,
    response: { 200: ProductManufacturerAddJsonModel.ProductManufacturerAddResponse200 },
    detail: {
      tags: ['product'],
      description: 'Add manufacturer to store and assign to product',
      operationId: 'ProductManufacturerAdd',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
