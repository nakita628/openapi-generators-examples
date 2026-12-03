import { Elysia } from 'elysia'
import { ErrorSchema, ProductSchema, ProductListSchema } from '../../components/schemas'
import { ProductsModel } from './model'

export const products = new Elysia()
  .model({ Error: ErrorSchema, Product: ProductSchema, ProductList: ProductListSchema })
  .get('/products', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProductsModel.getProductsQuery,
    response: { 200: 'ProductList', default: 'Error' },
    detail: {
      tags: ['Products'],
      summary: 'Product Types',
      description:
        'The Products endpoint returns information about the Uber products offered at a given location. The response includes the display name and other details about each product, and lists the products in the proper display order.',
      operationId: 'getProducts',
      security: [{ apikey: [] }],
    },
  })
