import { Hono } from 'hono'
import { postDescribeIndexStatsHandler } from '../routes'

export const describeIndexStatsHandler = new Hono().post(
  '/describe_index_stats',
  postDescribeIndexStatsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
