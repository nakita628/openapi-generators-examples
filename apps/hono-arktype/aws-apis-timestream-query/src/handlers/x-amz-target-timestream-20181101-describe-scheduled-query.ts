import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeScheduledQueryRequestSchema } from '../components'

export const xAmzTargetTimestream20181101DescribeScheduledQueryHandler = new Hono().post(
  '/#X-Amz-Target=Timestream_20181101.DescribeScheduledQuery',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Timestream_20181101.DescribeScheduledQuery'",
    }),
  ),
  sValidator('json', DescribeScheduledQueryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
