import { Hono } from 'hono'
import {
  postJobsHandler,
  getJobsJobIdHandler,
  patchJobsJobIdHandler,
  postJobsListHandler,
} from '../routes'

export const jobsHandler = new Hono()
  .post(
    '/jobs',
    postJobsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/jobs/:jobId',
    getJobsJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/jobs/:jobId',
    patchJobsJobIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/jobs/list',
    postJobsListHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
