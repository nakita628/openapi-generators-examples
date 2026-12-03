import { Hono } from 'hono'
import { getJobsHandler, postJobsHandler, putJobsNameHandler } from '../routes'

export const jobsHandler = new Hono()
  .get(
    '/jobs',
    getJobsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/jobs',
    postJobsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/jobs/:name',
    putJobsNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
