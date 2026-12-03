import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  ClientErrorResponseSchema,
  CurrencySchema,
  ProductSchema,
  ProductListSchema,
  ServerErrorSchema,
  ServerErrorResponseSchema,
  ValidationErrorSchema,
  ValidationErrorResponseSchema,
  VatSchema,
} from '../../components/schemas'
import { ProductsModel } from './model'

export const products = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    ClientErrorResponse: ClientErrorResponseSchema,
    Currency: CurrencySchema,
    Product: ProductSchema,
    ProductList: ProductListSchema,
    ServerError: ServerErrorSchema,
    ServerErrorResponse: ServerErrorResponseSchema,
    ValidationError: ValidationErrorSchema,
    ValidationErrorResponse: ValidationErrorResponseSchema,
    Vat: VatSchema,
  })
  .get('/products', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProductsModel.ListProductQuery,
    response: {
      200: 'ProductList',
      400: 'ClientErrorResponse',
      401: 'ClientErrorResponse',
      422: 'ValidationErrorResponse',
      500: 'ServerErrorResponse',
    },
    detail: {
      tags: ['Product'],
      summary: 'List all product',
      description:
        'Returns a list of your products. The partners are returned sorted by creation date, with the most recent partners appearing first.',
      operationId: 'ListProduct',
    },
  })
  .post('/products', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Product',
    response: {
      201: 'Product',
      400: 'ClientErrorResponse',
      401: 'ClientErrorResponse',
      403: 'ClientErrorResponse',
      422: 'ValidationErrorResponse',
      500: 'ServerErrorResponse',
    },
    detail: {
      tags: ['Product'],
      summary: 'Create a product',
      description: 'Create a new product. Returns a product object if the create is succeded.',
      operationId: 'CreateProduct',
    },
  })
  .get('/products/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProductsModel.GetProductParams,
    response: {
      200: 'Product',
      400: 'ClientErrorResponse',
      401: 'ClientErrorResponse',
      404: 'ClientErrorResponse',
      422: 'ValidationErrorResponse',
      500: 'ServerErrorResponse',
    },
    detail: {
      tags: ['Product'],
      summary: 'Retrieve a product',
      description: 'Retrieves the details of an existing product.',
      operationId: 'GetProduct',
    },
  })
  .put('/products/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProductsModel.UpdateProductParams,
    body: 'Product',
    response: {
      200: 'Product',
      400: 'ClientErrorResponse',
      401: 'ClientErrorResponse',
      403: 'ClientErrorResponse',
      404: 'ClientErrorResponse',
      422: 'ValidationErrorResponse',
      500: 'ServerErrorResponse',
    },
    detail: {
      tags: ['Product'],
      summary: 'Update a product',
      description:
        'Update an existing product. Returns a product object if the update is succeded.',
      operationId: 'UpdateProduct',
    },
  })
  .delete('/products/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProductsModel.DeleteProductParams,
    response: {
      204: t.Void(),
      400: 'ClientErrorResponse',
      401: 'ClientErrorResponse',
      403: 'ClientErrorResponse',
      404: 'ClientErrorResponse',
      500: 'ServerErrorResponse',
    },
    detail: {
      tags: ['Product'],
      summary: 'Delete a product',
      description: 'Delete an existing product.',
      operationId: 'DeleteProduct',
    },
  })
