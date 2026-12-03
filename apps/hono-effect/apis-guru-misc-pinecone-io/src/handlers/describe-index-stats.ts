import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DescribeIndexStatsRequestSchema } from '../components'

export const describeIndexStatsHandler = new Hono().post(
  '/describe_index_stats',
  sValidator('json', Schema.toStandardSchemaV1(DescribeIndexStatsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
