import { Hono } from 'hono'
import { getTaskExportsIndexHandler } from '../routes'

export const taskExportsHandler = new Hono().get(
  '/task_exports/',
  getTaskExportsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
