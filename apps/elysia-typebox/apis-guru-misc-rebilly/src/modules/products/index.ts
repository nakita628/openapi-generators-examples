import { Elysia, t } from 'elysia'
import {
  BlankProblemSchema,
  CommonProductSchema,
  DetailedProblemSchema,
  DocumentedProblemSchema,
  ErrorSchema,
  InvalidErrorSchema,
  LinkSchema,
  ProblemSchema,
  ProductSchema,
  ResourceCustomFieldsSchema,
  ResourceIdSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  ValidationErrorExtensionsSchema,
} from '../../components/schemas'
import { ProductsModel } from './model'

export const products = new Elysia()
  .model({
    BlankProblem: BlankProblemSchema,
    CommonProduct: CommonProductSchema,
    DetailedProblem: DetailedProblemSchema,
    DocumentedProblem: DocumentedProblemSchema,
    Error: ErrorSchema,
    InvalidError: InvalidErrorSchema,
    Link: LinkSchema,
    Problem: ProblemSchema,
    Product: ProductSchema,
    ResourceCustomFields: ResourceCustomFieldsSchema,
    ResourceId: ResourceIdSchema,
    SelfLink: SelfLinkSchema,
    ServerTimestamp: ServerTimestampSchema,
    ValidationErrorExtensions: ValidationErrorExtensionsSchema,
  })
  .get('/products', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ProductsModel.GetProductCollectionQuery,
    headers: ProductsModel.GetProductCollectionHeaders,
    response: { 200: ProductsModel.GetProductCollectionResponse200, 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['Products'],
      summary: 'Retrieve a list of products',
      description: 'Retrieve a list of products.\n',
      operationId: 'GetProductCollection',
    },
  })
  .post('/products', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ProductsModel.PostProductHeaders,
    body: 'Product',
    response: { 201: 'Product', 401: 'Error', 403: 'Error', 422: 'InvalidError' },
    detail: {
      tags: ['Products'],
      summary: 'Create a Product',
      description: 'Create a Product.\n',
      operationId: 'PostProduct',
    },
  })
  .get('/products/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProductsModel.GetProductParams,
    headers: ProductsModel.GetProductHeaders,
    response: { 200: 'Product', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Products'],
      summary: 'Retrieve a product',
      description: 'Retrieve a product with specified identifier string.\n',
      operationId: 'GetProduct',
    },
  })
  .put('/products/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ProductsModel.PutProductParams,
    headers: ProductsModel.PutProductHeaders,
    body: 'Product',
    response: { 200: 'Product', 201: 'Product', 401: 'Error', 403: 'Error', 422: 'InvalidError' },
    detail: {
      tags: ['Products'],
      summary: 'Create a product with predefined ID',
      description: 'Create a product with predefined identifier string.\n',
      operationId: 'PutProduct',
    },
  })
  .delete('/products/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProductsModel.DeleteProductParams,
    headers: ProductsModel.DeleteProductHeaders,
    response: { 204: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Products'],
      summary: 'Delete a product',
      description: 'Delete a product with predefined identifier string.\n',
      operationId: 'DeleteProduct',
    },
  })
