import { Hono } from 'hono'
import { getTasksHandler, getTasksIdHandler, patchTasksIdHandler } from '../routes'

export const tasksHandler = new Hono()
  .get(
    '/tasks',
    getTasksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/:id',
    getTasksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tasks/:id',
    patchTasksIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
