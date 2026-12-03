import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetColumnStatisticsForTableRequestSchema } from '../components'

export const xAmzTargetAwsGlueGetColumnStatisticsForTableHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetColumnStatisticsForTable',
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
      'x-amz-target': "'AWSGlue.GetColumnStatisticsForTable'",
    }),
  ),
  sValidator('json', GetColumnStatisticsForTableRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
