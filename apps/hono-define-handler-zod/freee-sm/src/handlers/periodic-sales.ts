import { Hono } from 'hono'
import {
  getPeriodicSalesHandler,
  postPeriodicSalesHandler,
  getPeriodicSalesIdHandler,
  patchPeriodicSalesIdHandler,
  getPeriodicSalesIdSalesEntriesHandler,
  postPeriodicSalesIdCancellationHandler,
} from '../routes'

export const periodicSalesHandler = new Hono()
  .get(
    '/periodic_sales',
    getPeriodicSalesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/periodic_sales',
    postPeriodicSalesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/periodic_sales/:id',
    getPeriodicSalesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/periodic_sales/:id',
    patchPeriodicSalesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/periodic_sales/:id/sales_entries',
    getPeriodicSalesIdSalesEntriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/periodic_sales/:id/cancellation',
    postPeriodicSalesIdCancellationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
