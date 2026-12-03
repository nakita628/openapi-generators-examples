import { Hono } from 'hono'
import {
  getOrdersHandler,
  postOrdersHandler,
  getOrdersIdHandler,
  deleteOrdersIdHandler,
  putOrdersIdShipHandler,
  putOrdersIdStatusHandler,
} from '../routes'

export const ordersHandler = new Hono()
  .get(
    '/orders',
    getOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/orders',
    postOrdersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/orders/:id',
    getOrdersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/orders/:id',
    deleteOrdersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/orders/:id/ship',
    putOrdersIdShipHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/orders/:id/status',
    putOrdersIdStatusHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
