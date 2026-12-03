import { Hono } from 'hono'
import { postJobsHandler } from '../routes'

export const jobsHandler = new Hono().post(
  '/jobs',
  postJobsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
