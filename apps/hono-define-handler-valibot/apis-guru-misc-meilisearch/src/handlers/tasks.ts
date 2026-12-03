import { Hono } from 'hono'
import {
  getTasksHandler,
  deleteTasksHandler,
  getTasks0Handler,
  postTasksCancelHandler,
} from '../routes'

export const tasksHandler = new Hono()
  .get(
    '/tasks',
    getTasksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tasks',
    deleteTasksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/0',
    getTasks0Handler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/cancel',
    postTasksCancelHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
