import { Hono } from 'hono'
import {
  getScenesDashboardIndexHandler,
  getScenesOrderListIndexHandler,
  getScenesRecurrenceListIndexHandler,
  getScenesTaskListIndexHandler,
} from '../routes'

export const scenesHandler = new Hono()
  .get(
    '/scenes/dashboard/',
    getScenesDashboardIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scenes/order_list/',
    getScenesOrderListIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scenes/recurrence_list/',
    getScenesRecurrenceListIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scenes/task_list/',
    getScenesTaskListIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
