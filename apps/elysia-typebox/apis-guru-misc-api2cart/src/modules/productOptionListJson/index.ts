import { Elysia } from 'elysia'
import { ProductOptionSchema, ProductOptionItemSchema } from '../../components/schemas'
import { ProductOptionListJsonModel } from './model'

export const productOptionListJson = new Elysia()
  .model({ ProductOption: ProductOptionSchema, ProductOptionItem: ProductOptionItemSchema })
  .get('/product.option.list.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProductOptionListJsonModel.ProductOptionListQuery,
    response: { 200: ProductOptionListJsonModel.ProductOptionListResponse200 },
    detail: {
      tags: ['product'],
      description: 'Get list of options.',
      operationId: 'ProductOptionList',
      security: [{ api_key: [], store_key: [] }],
    },
  })
