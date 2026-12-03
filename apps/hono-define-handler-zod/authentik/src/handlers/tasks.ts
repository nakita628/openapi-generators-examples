import { Hono } from 'hono'
import {
  getTasksSchedulesIndexHandler,
  getTasksSchedulesIdIndexHandler,
  putTasksSchedulesIdIndexHandler,
  patchTasksSchedulesIdIndexHandler,
  postTasksSchedulesIdSendIndexHandler,
  getTasksTasksIndexHandler,
  getTasksTasksMessageIdIndexHandler,
  postTasksTasksMessageIdRetryIndexHandler,
  getTasksTasksStatusIndexHandler,
  getTasksWorkersIndexHandler,
} from '../routes'

export const tasksHandler = new Hono()
  .get(
    '/tasks/schedules/',
    getTasksSchedulesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/schedules/:id/',
    getTasksSchedulesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tasks/schedules/:id/',
    putTasksSchedulesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tasks/schedules/:id/',
    patchTasksSchedulesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/schedules/:id/send/',
    postTasksSchedulesIdSendIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/tasks/',
    getTasksTasksIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/tasks/:message_id/',
    getTasksTasksMessageIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tasks/tasks/:message_id/retry/',
    postTasksTasksMessageIdRetryIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/tasks/status/',
    getTasksTasksStatusIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tasks/workers/',
    getTasksWorkersIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
