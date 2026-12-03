import { Elysia, t } from 'elysia'
import { ProductsModel } from './model'

export const products = new Elysia()
  .get('/products', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProductsModel.products_queryQuery,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of text products',
      operationId: 'products_query',
    },
  })
  .get('/products/locations', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of valid text product issuance locations',
      operationId: 'product_locations',
    },
  })
  .get('/products/types', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of valid text product types and codes',
      operationId: 'product_types',
    },
  })
  .get('/products/:productId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProductsModel.productParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: { tags: [], description: 'Returns a specific text product', operationId: 'product' },
  })
  .get('/products/types/:typeId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProductsModel.products_typeParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of text products of a given type',
      operationId: 'products_type',
    },
  })
  .get('/products/types/:typeId/locations', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProductsModel.products_type_locationsParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns a list of valid text product issuance locations for a given product type',
      operationId: 'products_type_locations',
    },
  })
  .get('/products/locations/:locationId/types', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProductsModel.location_productsParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of valid text product types for a given issuance location',
      operationId: 'location_products',
    },
  })
  .get('/products/types/:typeId/locations/:locationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProductsModel.products_type_locationParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of text products of a given type for a given issuance location',
      operationId: 'products_type_location',
    },
  })
  .get('/products/types/:typeId/locations/:locationId/latest', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProductsModel.latest_product_type_locationParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns latest text products of a given type for a given issuance location with product text',
      operationId: 'latest_product_type_location',
    },
  })
