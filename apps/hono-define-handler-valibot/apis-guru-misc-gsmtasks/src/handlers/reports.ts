import { Hono } from 'hono'
import { getReportsTasksStatesCountIndexHandler } from '../routes'

export const reportsHandler = new Hono().get(
  '/reports/tasks/states_count/',
  getReportsTasksStatesCountIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
