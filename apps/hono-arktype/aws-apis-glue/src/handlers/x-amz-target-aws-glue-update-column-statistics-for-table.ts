import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateColumnStatisticsForTableRequestSchema } from '../components'

export const xAmzTargetAwsGlueUpdateColumnStatisticsForTableHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.UpdateColumnStatisticsForTable',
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
      'x-amz-target': "'AWSGlue.UpdateColumnStatisticsForTable'",
    }),
  ),
  sValidator('json', UpdateColumnStatisticsForTableRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
