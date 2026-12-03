import { Hono } from 'hono'
import { postJobsJobIdCancelHandler, getJobsJobIdHandler } from '../routes'

export const jobsHandler = new Hono()
  .post(
    '/jobs/:job-id/cancel',
    postJobsJobIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/jobs/:job_id',
    getJobsJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
