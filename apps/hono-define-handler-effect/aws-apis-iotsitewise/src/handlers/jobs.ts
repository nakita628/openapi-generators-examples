import { Hono } from 'hono'
import { getJobsHandler, postJobsHandler, getJobsJobIdHandler } from '../routes'

export const jobsHandler = new Hono()
  .get(
    '/jobs',
    getJobsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/jobs',
    postJobsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/jobs/:jobId',
    getJobsJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
