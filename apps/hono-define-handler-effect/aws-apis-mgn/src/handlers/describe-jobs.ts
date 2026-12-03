import { Hono } from 'hono'
import { postDescribeJobsHandler } from '../routes'

export const describeJobsHandler = new Hono().post(
  '/DescribeJobs',
  postDescribeJobsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
