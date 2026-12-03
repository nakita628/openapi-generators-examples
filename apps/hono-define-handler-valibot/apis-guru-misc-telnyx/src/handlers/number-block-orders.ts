import { Hono } from 'hono'
import {
  getNumberBlockOrdersHandler,
  postNumberBlockOrdersHandler,
  getNumberBlockOrdersNumberBlockOrderIdHandler,
} from '../routes'

export const numberBlockOrdersHandler = new Hono()
  .get(
    '/number_block_orders',
    getNumberBlockOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/number_block_orders',
    postNumberBlockOrdersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/number_block_orders/:number_block_order_id',
    getNumberBlockOrdersNumberBlockOrderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
