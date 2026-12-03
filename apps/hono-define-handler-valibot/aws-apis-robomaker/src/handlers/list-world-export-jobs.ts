import { Hono } from 'hono'
import { postListWorldExportJobsHandler } from '../routes'

export const listWorldExportJobsHandler = new Hono().post(
  '/listWorldExportJobs',
  postListWorldExportJobsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
