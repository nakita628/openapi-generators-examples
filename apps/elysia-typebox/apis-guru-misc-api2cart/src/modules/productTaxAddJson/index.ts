import { Elysia } from 'elysia'
import { ProductTaxAddSchema } from '../../components/schemas'
import { ProductTaxAddJsonModel } from './model'

export const productTaxAddJson = new Elysia()
  .model({ ProductTaxAdd: ProductTaxAddSchema })
  .post('/product.tax.add.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProductTaxAdd',
    response: { 200: ProductTaxAddJsonModel.ProductTaxAddResponse200 },
    detail: {
      tags: ['product'],
      description: 'Add tax class and tax rate to store and assign to product.',
      operationId: 'ProductTaxAdd',
      security: [{ api_key: [], store_key: [] }],
    },
  })
