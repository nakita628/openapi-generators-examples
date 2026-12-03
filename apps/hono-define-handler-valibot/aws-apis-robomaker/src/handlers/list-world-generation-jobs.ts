import { Hono } from 'hono'
import { postListWorldGenerationJobsHandler } from '../routes'

export const listWorldGenerationJobsHandler = new Hono().post(
  '/listWorldGenerationJobs',
  postListWorldGenerationJobsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
