import { Hono } from 'hono'
import {
  getTasksHandler,
  postTasksHandler,
  getTasksIdHandler,
  postTasksIdCancelHandler,
} from '../routes'

export const tasksHandler = new Hono()
  .get(
    '/tasks',
    getTasksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks',
    postTasksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/:id',
    getTasksIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/:id:cancel',
    postTasksIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
