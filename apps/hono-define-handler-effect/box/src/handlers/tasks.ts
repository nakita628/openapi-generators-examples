import { Hono } from 'hono'
import {
  postTasksHandler,
  getTasksTaskIdHandler,
  putTasksTaskIdHandler,
  deleteTasksTaskIdHandler,
  getTasksTaskIdAssignmentsHandler,
} from '../routes'

export const tasksHandler = new Hono()
  .post(
    '/tasks',
    postTasksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/:task_id',
    getTasksTaskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tasks/:task_id',
    putTasksTaskIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tasks/:task_id',
    deleteTasksTaskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/:task_id/assignments',
    getTasksTaskIdAssignmentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
