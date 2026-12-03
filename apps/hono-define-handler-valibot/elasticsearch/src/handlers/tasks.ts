import { Hono } from 'hono'
import {
  postTasksCancelHandler,
  postTasksTaskIdCancelHandler,
  getTasksTaskIdHandler,
  getTasksHandler,
} from '../routes'

export const tasksHandler = new Hono()
  .post(
    '/_tasks/_cancel',
    postTasksCancelHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_tasks/:task_id/_cancel',
    postTasksTaskIdCancelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_tasks/:task_id',
    getTasksTaskIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_tasks',
    getTasksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
