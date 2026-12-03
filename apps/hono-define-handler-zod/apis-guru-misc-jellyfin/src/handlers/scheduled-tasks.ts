import { Hono } from 'hono'
import {
  getScheduledTasksHandler,
  postScheduledTasksRunningTaskIdHandler,
  deleteScheduledTasksRunningTaskIdHandler,
  getScheduledTasksTaskIdHandler,
  postScheduledTasksTaskIdTriggersHandler,
} from '../routes'

export const scheduledTasksHandler = new Hono()
  .get(
    '/ScheduledTasks',
    getScheduledTasksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ScheduledTasks/Running/:taskId',
    postScheduledTasksRunningTaskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ScheduledTasks/Running/:taskId',
    deleteScheduledTasksRunningTaskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ScheduledTasks/:taskId',
    getScheduledTasksTaskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ScheduledTasks/:taskId/Triggers',
    postScheduledTasksTaskIdTriggersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
