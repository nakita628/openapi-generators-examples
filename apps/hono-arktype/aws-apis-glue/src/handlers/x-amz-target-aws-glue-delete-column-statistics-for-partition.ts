import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteColumnStatisticsForPartitionRequestSchema } from '../components'

export const xAmzTargetAwsGlueDeleteColumnStatisticsForPartitionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForPartition',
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
      'x-amz-target': "'AWSGlue.DeleteColumnStatisticsForPartition'",
    }),
  ),
  sValidator('json', DeleteColumnStatisticsForPartitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
