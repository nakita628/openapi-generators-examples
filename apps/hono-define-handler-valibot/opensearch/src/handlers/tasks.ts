import { Hono } from 'hono'
import {
  getTasksHandler,
  postTasksCancelHandler,
  getTasksTaskIdHandler,
  postTasksTaskIdCancelHandler,
} from '../routes'

export const tasksHandler = new Hono()
  .get(
    '/_tasks',
    getTasksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_tasks/_cancel',
    postTasksCancelHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_tasks/:task_id',
    getTasksTaskIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_tasks/:task_id/_cancel',
    postTasksTaskIdCancelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
