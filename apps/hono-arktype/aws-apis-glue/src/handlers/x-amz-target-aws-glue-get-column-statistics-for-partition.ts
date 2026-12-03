import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetColumnStatisticsForPartitionRequestSchema } from '../components'

export const xAmzTargetAwsGlueGetColumnStatisticsForPartitionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetColumnStatisticsForPartition',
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
      'x-amz-target': "'AWSGlue.GetColumnStatisticsForPartition'",
    }),
  ),
  sValidator('json', GetColumnStatisticsForPartitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
