import { Elysia } from 'elysia'
import { ProductFieldsJsonModel } from './model'

export const productFieldsJson = new Elysia().get('/product.fields.json', () => { throw new Error('Not implemented') }, {
  response: { 200: ProductFieldsJsonModel.ProductFieldsResponse200 },
  detail: {
    tags: ['product'],
    description: 'Retrieve all available fields for product item in store.',
    operationId: 'ProductFields',
    security: [{ api_key: [], store_key: [] }],
  },
})
