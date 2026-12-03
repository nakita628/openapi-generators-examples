import { Hono } from 'hono'
import { getDocgenJobsJobIdHandler, getDocgenJobsHandler } from '../routes'

export const docgenJobsHandler = new Hono()
  .get(
    '/docgen_jobs/:job_id',
    getDocgenJobsJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/docgen_jobs',
    getDocgenJobsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
