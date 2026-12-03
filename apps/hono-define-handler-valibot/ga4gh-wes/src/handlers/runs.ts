import { Hono } from 'hono'
import {
  getRunsHandler,
  postRunsHandler,
  getRunsRunIdHandler,
  getRunsRunIdStatusHandler,
  getRunsRunIdTasksHandler,
  getRunsRunIdTasksTaskIdHandler,
  postRunsRunIdCancelHandler,
} from '../routes'

export const runsHandler = new Hono()
  .get(
    '/runs',
    getRunsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/runs',
    postRunsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/runs/:run_id',
    getRunsRunIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/runs/:run_id/status',
    getRunsRunIdStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/runs/:run_id/tasks',
    getRunsRunIdTasksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/runs/:run_id/tasks/:task_id',
    getRunsRunIdTasksTaskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/runs/:run_id/cancel',
    postRunsRunIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
