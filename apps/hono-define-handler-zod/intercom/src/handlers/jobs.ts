import { Hono } from 'hono'
import { getJobsStatusJobIdHandler } from '../routes'

export const jobsHandler = new Hono().get(
  '/jobs/status/:job_id',
  getJobsStatusJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
