import { Elysia, t } from 'elysia'
import { InfosSchema, ItemsSchema, NetlicensingSchema } from '../../components/schemas'
import { ProductModel } from './model'

export const product = new Elysia()
  .model({ Infos: InfosSchema, Items: ItemsSchema, Netlicensing: NetlicensingSchema })
  .get('/product', () => { throw new Error('Not implemented') }, {
    response: {
      200: ProductModel.listProductsResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Product'],
      summary: 'List Products',
      description: 'Return a list of all configured Products for the current Vendor',
      operationId: 'listProducts',
      security: [{ basicAuth: [] }],
    },
  })
  .post('/product', ({ body }) => { throw new Error('Not implemented') }, {
    body: ProductModel.createProductBody,
    response: {
      200: 'Netlicensing',
      400: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Product'],
      summary: 'Create Product',
      description: 'Creates a new Product',
      operationId: 'createProduct',
      security: [{ basicAuth: [] }],
    },
  })
  .get('/product/:productNumber', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProductModel.productNumberParams,
    response: { 200: 'Netlicensing', 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Product'],
      summary: 'Get Product',
      description: "Return a Product by 'productNumber'",
      operationId: 'productNumber',
      security: [{ basicAuth: [] }],
    },
  })
  .post('/product/:productNumber', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProductModel.updateProductParams,
    body: ProductModel.updateProductBody,
    response: {
      200: 'Netlicensing',
      400: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Product'],
      summary: 'Update Product',
      description: 'Sets the provided properties to a Product. Return an updated Product',
      operationId: 'updateProduct',
      security: [{ basicAuth: [] }],
    },
  })
  .delete('/product/:productNumber', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProductModel.deleteProductParams,
    query: ProductModel.deleteProductQuery,
    response: { 200: 'Netlicensing', 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Product'],
      summary: 'Delete Product',
      description: "Delete a Product by 'number'",
      operationId: 'deleteProduct',
      security: [{ basicAuth: [] }],
    },
  })
