import { Hono } from 'hono'
import {
  getTasksHandler,
  deleteTasksHandler,
  postTasksCancelHandler,
  getTasksTaskUidHandler,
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
  .post(
    '/tasks/cancel',
    postTasksCancelHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/:taskUid',
    getTasksTaskUidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
