import { Hono } from 'hono'
import {
  getOrdersIndexHandler,
  postOrdersIndexHandler,
  getOrdersIdIndexHandler,
  putOrdersIdIndexHandler,
  patchOrdersIdIndexHandler,
} from '../routes'

export const ordersHandler = new Hono()
  .get(
    '/orders/',
    getOrdersIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orders/',
    postOrdersIndexHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orders/:id/',
    getOrdersIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/orders/:id/',
    putOrdersIdIndexHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/orders/:id/',
    patchOrdersIdIndexHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
