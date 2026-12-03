import { Elysia } from 'elysia'
import { ProductPriceUpdateSchema } from '../../components/schemas'
import { ProductPriceUpdateJsonModel } from './model'

export const productPriceUpdateJson = new Elysia()
  .model({ ProductPriceUpdate: ProductPriceUpdateSchema })
  .put('/product.price.update.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProductPriceUpdate',
    response: { 200: ProductPriceUpdateJsonModel.ProductPriceUpdateResponse200 },
    detail: {
      tags: ['product'],
      description: 'Update some prices of the product.',
      operationId: 'ProductPriceUpdate',
      security: [{ api_key: [], store_key: [] }],
    },
  })
