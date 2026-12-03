import { Hono } from 'hono'
import {
  getJobsHandler,
  getJobsPollHandler,
  getJobsJobIdHandler,
  postJobsJobIdStatusHandler,
} from '../routes'

export const jobsHandler = new Hono()
  .get(
    '/jobs',
    getJobsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/jobs/poll',
    getJobsPollHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/jobs/:jobId',
    getJobsJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/jobs/:jobId/status',
    postJobsJobIdStatusHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
