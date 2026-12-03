import { Hono } from 'hono'
import {
  getSalesSchedulesHandler,
  getSalesSchedulesIdHandler,
  deleteSalesSchedulesIdHandler,
  patchSalesSchedulesIdHandler,
  postSalesSchedulesIdActualizationHandler,
} from '../routes'

export const salesSchedulesHandler = new Hono()
  .get(
    '/sales_schedules',
    getSalesSchedulesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sales_schedules/:id',
    getSalesSchedulesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sales_schedules/:id',
    deleteSalesSchedulesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sales_schedules/:id',
    patchSalesSchedulesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sales_schedules/:id/actualization',
    postSalesSchedulesIdActualizationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
