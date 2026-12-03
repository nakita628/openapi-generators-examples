import { Hono } from 'hono'
import { getTasksHandler, getTasksTaskIdHandler } from '../routes'

export const tasksHandler = new Hono()
  .get(
    '/tasks',
    getTasksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/:taskId',
    getTasksTaskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
