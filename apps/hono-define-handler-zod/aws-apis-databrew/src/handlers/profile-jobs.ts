import { Hono } from 'hono'
import { postProfileJobsHandler, putProfileJobsNameHandler } from '../routes'

export const profileJobsHandler = new Hono()
  .post(
    '/profileJobs',
    postProfileJobsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/profileJobs/:name',
    putProfileJobsNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
