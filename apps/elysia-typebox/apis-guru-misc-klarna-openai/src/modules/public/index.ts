import { Elysia, t } from 'elysia'
import { ProductSchema, ProductResponseSchema } from '../../components/schemas'
import { PublicModel } from './model'

export const publicModule = new Elysia()
  .model({ Product: ProductSchema, ProductResponse: ProductResponseSchema })
  .get('/public/openai/v0/products', ({ query }) => { throw new Error('Not implemented') }, {
    query: PublicModel.productsUsingGETQuery,
    response: { 200: 'ProductResponse', 503: t.Void() },
    detail: {
      tags: ['open-ai-product-endpoint'],
      summary: 'API for fetching Klarna product information',
      operationId: 'productsUsingGET',
    },
  })
