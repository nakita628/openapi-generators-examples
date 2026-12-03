import { Elysia } from 'elysia'
import { ProductPriceAddSchema } from '../../components/schemas'
import { ProductPriceAddJsonModel } from './model'

export const productPriceAddJson = new Elysia()
  .model({ ProductPriceAdd: ProductPriceAddSchema })
  .post('/product.price.add.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProductPriceAdd',
    response: { 200: ProductPriceAddJsonModel.ProductPriceAddResponse200 },
    detail: {
      tags: ['product'],
      description: 'Add some prices to the product.',
      operationId: 'ProductPriceAdd',
      security: [{ api_key: [], store_key: [] }],
    },
  })
