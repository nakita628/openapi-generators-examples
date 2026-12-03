import { Hono } from 'hono'
import {
  getEcommerceCustomersHandler,
  getEcommerceCustomersIdHandler,
  getEcommerceOrdersHandler,
  getEcommerceOrdersIdHandler,
  getEcommerceProductsHandler,
  getEcommerceProductsIdHandler,
  getEcommerceStoreHandler,
} from '../routes'

export const ecommerceHandler = new Hono()
  .get(
    '/ecommerce/customers',
    getEcommerceCustomersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ecommerce/customers/:id',
    getEcommerceCustomersIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ecommerce/orders',
    getEcommerceOrdersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ecommerce/orders/:id',
    getEcommerceOrdersIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ecommerce/products',
    getEcommerceProductsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ecommerce/products/:id',
    getEcommerceProductsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ecommerce/store',
    getEcommerceStoreHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
