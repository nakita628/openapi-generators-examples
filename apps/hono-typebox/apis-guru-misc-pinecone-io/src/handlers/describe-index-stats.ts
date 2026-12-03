import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { DescribeIndexStatsRequestSchema } from '../components'

export const describeIndexStatsHandler = new Hono().post(
  '/describe_index_stats',
  tbValidator('json', DescribeIndexStatsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
