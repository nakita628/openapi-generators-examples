import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetHomeRegionRequestSchema } from '../components'

export const xAmzTargetAwsMigrationHubMultiAccountServiceGetHomeRegionHandler = new Hono().post(
  '/#X-Amz-Target=AWSMigrationHubMultiAccountService.GetHomeRegion',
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
      'x-amz-target': "'AWSMigrationHubMultiAccountService.GetHomeRegion'",
    }),
  ),
  sValidator('json', GetHomeRegionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
