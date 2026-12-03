import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StopDataSourceSyncJobRequestSchema } from '../components'

export const xAmzTargetAwsKendraFrontendServiceStopDataSourceSyncJobHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.StopDataSourceSyncJob',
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
      'x-amz-target': "'AWSKendraFrontendService.StopDataSourceSyncJob'",
    }),
  ),
  sValidator('json', StopDataSourceSyncJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
