import { Hono } from 'hono'
import {
  getV1CatalogsProductsHandler,
  postV1CatalogsProductsHandler,
  getV1CatalogsProductsProductIdHandler,
  patchV1CatalogsProductsProductIdHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/catalogs/products',
    getV1CatalogsProductsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/catalogs/products',
    postV1CatalogsProductsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/catalogs/products/:product_id',
    getV1CatalogsProductsProductIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/catalogs/products/:product_id',
    patchV1CatalogsProductsProductIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
