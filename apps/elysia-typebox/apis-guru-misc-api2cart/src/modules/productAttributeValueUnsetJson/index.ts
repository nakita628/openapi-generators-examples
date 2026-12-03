import { Elysia } from 'elysia'
import { ProductAttributeValueUnsetJsonModel } from './model'

export const productAttributeValueUnsetJson = new Elysia().post(
  '/product.attribute.value.unset.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: ProductAttributeValueUnsetJsonModel.ProductAttributeValueUnsetQuery,
    response: { 200: ProductAttributeValueUnsetJsonModel.ProductAttributeValueUnsetResponse200 },
    detail: {
      tags: ['product'],
      description: 'Removes attribute value for a product.',
      operationId: 'ProductAttributeValueUnset',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
