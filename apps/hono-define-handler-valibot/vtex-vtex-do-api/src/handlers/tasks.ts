import { Hono } from 'hono'
import {
  getTasksHandler,
  postTasksHandler,
  getTasksTaskIdHandler,
  putTasksTaskIdHandler,
  postTasksTaskIdCommentsHandler,
} from '../routes'

export const tasksHandler = new Hono()
  .get(
    '/tasks',
    getTasksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks',
    postTasksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/:taskId',
    getTasksTaskIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tasks/:taskId',
    putTasksTaskIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/:taskId/comments',
    postTasksTaskIdCommentsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
