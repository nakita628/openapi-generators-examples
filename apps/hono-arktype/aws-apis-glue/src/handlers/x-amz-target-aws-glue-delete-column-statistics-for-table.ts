import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteColumnStatisticsForTableRequestSchema } from '../components'

export const xAmzTargetAwsGlueDeleteColumnStatisticsForTableHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeleteColumnStatisticsForTable',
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
      'x-amz-target': "'AWSGlue.DeleteColumnStatisticsForTable'",
    }),
  ),
  sValidator('json', DeleteColumnStatisticsForTableRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
