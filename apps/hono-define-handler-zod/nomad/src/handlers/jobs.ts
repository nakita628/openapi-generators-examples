import { Hono } from 'hono'
import { getJobsHandler, postJobsHandler, postJobsParseHandler } from '../routes'

export const jobsHandler = new Hono()
  .get(
    '/jobs',
    getJobsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/jobs',
    postJobsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/jobs/parse',
    postJobsParseHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
