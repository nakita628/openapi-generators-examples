import { Hono } from 'hono'
import { getEarningsOrdersHandler, getEarningsOrdersIdHandler } from '../routes'

export const earningsOrdersHandler = new Hono()
  .get(
    '/EarningsOrders',
    getEarningsOrdersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/EarningsOrders/:id',
    getEarningsOrdersIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
