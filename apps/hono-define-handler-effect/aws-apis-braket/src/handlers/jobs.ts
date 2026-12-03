import { Hono } from 'hono'
import { postJobsHandler } from '../routes'

export const jobsHandler = new Hono().post(
  '/jobs',
  postJobsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
