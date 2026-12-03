import { Elysia } from 'elysia'
import { ProductAttributeValueSetJsonModel } from './model'

export const productAttributeValueSetJson = new Elysia().post(
  '/product.attribute.value.set.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: ProductAttributeValueSetJsonModel.ProductAttributeValueSetQuery,
    response: { 200: ProductAttributeValueSetJsonModel.ProductAttributeValueSetResponse200 },
    detail: {
      tags: ['product'],
      description: 'Set attribute value to product.',
      operationId: 'ProductAttributeValueSet',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
