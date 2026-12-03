import { Hono } from 'hono'
import {
  getSalesOrdersHandler,
  postSalesOrdersHandler,
  getSalesOrdersIdHandler,
  patchSalesOrdersIdHandler,
  postSalesOrdersIdCancellationHandler,
} from '../routes'

export const salesOrdersHandler = new Hono()
  .get(
    '/sales_orders',
    getSalesOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sales_orders',
    postSalesOrdersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sales_orders/:id',
    getSalesOrdersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sales_orders/:id',
    patchSalesOrdersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sales_orders/:id/cancellation',
    postSalesOrdersIdCancellationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
