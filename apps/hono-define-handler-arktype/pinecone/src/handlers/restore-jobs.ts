import { Hono } from 'hono'
import { getRestoreJobsHandler, getRestoreJobsJobIdHandler } from '../routes'

export const restoreJobsHandler = new Hono()
  .get(
    '/restore-jobs',
    getRestoreJobsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/restore-jobs/:job_id',
    getRestoreJobsJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
