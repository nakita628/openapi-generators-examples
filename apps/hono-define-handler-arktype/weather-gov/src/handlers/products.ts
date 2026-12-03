import { Hono } from 'hono'
import {
  getProductsHandler,
  getProductsLocationsHandler,
  getProductsTypesHandler,
  getProductsProductIdHandler,
  getProductsTypesTypeIdHandler,
  getProductsTypesTypeIdLocationsHandler,
  getProductsLocationsLocationIdTypesHandler,
  getProductsTypesTypeIdLocationsLocationIdHandler,
  getProductsTypesTypeIdLocationsLocationIdLatestHandler,
} from '../routes'

export const productsHandler = new Hono()
  .get(
    '/products',
    getProductsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/products/locations',
    getProductsLocationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/products/types',
    getProductsTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/products/:productId',
    getProductsProductIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/products/types/:typeId',
    getProductsTypesTypeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/products/types/:typeId/locations',
    getProductsTypesTypeIdLocationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/products/locations/:locationId/types',
    getProductsLocationsLocationIdTypesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/products/types/:typeId/locations/:locationId',
    getProductsTypesTypeIdLocationsLocationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/products/types/:typeId/locations/:locationId/latest',
    getProductsTypesTypeIdLocationsLocationIdLatestHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
