import { Elysia, t } from 'elysia'
import { ProductsModel } from './model'

export const products = new Elysia()
  .get('/products', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ProductsModel.ListAllProductsHeaders,
    response: { 200: t.Void() },
    detail: { tags: ['Products'], summary: 'List all products', operationId: 'List all products' },
  })
  .get('/products/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProductsModel.GetAProductParams,
    headers: ProductsModel.GetAProductHeaders,
    response: { 200: t.Void() },
    detail: { tags: ['Products'], summary: 'Get a Product', operationId: 'Get a Product' },
  })
