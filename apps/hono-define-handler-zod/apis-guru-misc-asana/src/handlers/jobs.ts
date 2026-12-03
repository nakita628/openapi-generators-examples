import { Hono } from 'hono'
import { getJobsJobGidHandler } from '../routes'

export const jobsHandler = new Hono().get(
  '/jobs/:job_gid',
  getJobsJobGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
