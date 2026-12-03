import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateDataSourceRequestSchema } from '../components'

export const xAmzTargetAwsKendraFrontendServiceUpdateDataSourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.UpdateDataSource',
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
      'x-amz-target': "'AWSKendraFrontendService.UpdateDataSource'",
    }),
  ),
  sValidator('json', UpdateDataSourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
