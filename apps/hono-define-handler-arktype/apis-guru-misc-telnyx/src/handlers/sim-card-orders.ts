import { Hono } from 'hono'
import {
  getSimCardOrdersHandler,
  postSimCardOrdersHandler,
  getSimCardOrdersIdHandler,
} from '../routes'

export const simCardOrdersHandler = new Hono()
  .get(
    '/sim_card_orders',
    getSimCardOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sim_card_orders',
    postSimCardOrdersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sim_card_orders/:id',
    getSimCardOrdersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
