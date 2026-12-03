import { Hono } from 'hono'
import {
  getSubNumberOrdersHandler,
  getSubNumberOrdersSubNumberOrderIdHandler,
  patchSubNumberOrdersSubNumberOrderIdHandler,
} from '../routes'

export const subNumberOrdersHandler = new Hono()
  .get(
    '/sub_number_orders',
    getSubNumberOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sub_number_orders/:sub_number_order_id',
    getSubNumberOrdersSubNumberOrderIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sub_number_orders/:sub_number_order_id',
    patchSubNumberOrdersSubNumberOrderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
