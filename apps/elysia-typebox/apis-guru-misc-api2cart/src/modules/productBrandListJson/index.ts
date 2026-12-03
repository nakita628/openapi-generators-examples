import { Elysia } from 'elysia'
import { A2CDateTimeSchema, BrandSchema, ImageSchema } from '../../components/schemas'
import { ProductBrandListJsonModel } from './model'

export const productBrandListJson = new Elysia()
  .model({ A2CDateTime: A2CDateTimeSchema, Brand: BrandSchema, Image: ImageSchema })
  .get('/product.brand.list.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProductBrandListJsonModel.ProductBrandListQuery,
    response: { 200: ProductBrandListJsonModel.ProductBrandListResponse200 },
    detail: {
      tags: ['product'],
      description: 'Get list of brands from your store.',
      operationId: 'ProductBrandList',
      security: [{ api_key: [], store_key: [] }],
    },
  })
