import { Hono } from 'hono'
import {
  postCrmTaskSeries202609Handler,
  getCrmTaskSeries202609TaskIdHandler,
  deleteCrmTaskSeries202609TaskIdHandler,
  patchCrmTaskSeries202609TaskIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .post(
    '/crm/task-series/2026-09',
    postCrmTaskSeries202609Handler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/task-series/2026-09/:taskId',
    getCrmTaskSeries202609TaskIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/task-series/2026-09/:taskId',
    deleteCrmTaskSeries202609TaskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/task-series/2026-09/:taskId',
    patchCrmTaskSeries202609TaskIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
