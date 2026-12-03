import { Hono } from 'hono'
import {
  getTaskRunsHandler,
  postTaskRunsHandler,
  getTaskRunsEventsHandler,
  getTaskRunsTaskRunIdHandler,
  deleteTaskRunsTaskRunIdHandler,
} from '../routes'

export const taskRunsHandler = new Hono()
  .get(
    '/task-runs',
    getTaskRunsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/task-runs',
    postTaskRunsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/task-runs/events',
    getTaskRunsEventsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/task-runs/:taskRunId',
    getTaskRunsTaskRunIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/task-runs/:taskRunId',
    deleteTaskRunsTaskRunIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
