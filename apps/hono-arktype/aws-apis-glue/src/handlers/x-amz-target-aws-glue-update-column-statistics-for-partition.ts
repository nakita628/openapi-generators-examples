import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateColumnStatisticsForPartitionRequestSchema } from '../components'

export const xAmzTargetAwsGlueUpdateColumnStatisticsForPartitionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForPartition',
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
      'x-amz-target': "'AWSGlue.UpdateColumnStatisticsForPartition'",
    }),
  ),
  sValidator('json', UpdateColumnStatisticsForPartitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
