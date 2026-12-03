import { Hono } from 'hono'
import {
  getNumberOrdersHandler,
  postNumberOrdersHandler,
  getNumberOrdersNumberOrderIdHandler,
  patchNumberOrdersNumberOrderIdHandler,
} from '../routes'

export const numberOrdersHandler = new Hono()
  .get(
    '/number_orders',
    getNumberOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/number_orders',
    postNumberOrdersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/number_orders/:number_order_id',
    getNumberOrdersNumberOrderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/number_orders/:number_order_id',
    patchNumberOrdersNumberOrderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
