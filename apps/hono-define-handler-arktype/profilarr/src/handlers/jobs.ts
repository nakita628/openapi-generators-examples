import { Hono } from 'hono'
import { getJobsIdHandler } from '../routes'

export const jobsHandler = new Hono().get(
  '/jobs/:id',
  getJobsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
