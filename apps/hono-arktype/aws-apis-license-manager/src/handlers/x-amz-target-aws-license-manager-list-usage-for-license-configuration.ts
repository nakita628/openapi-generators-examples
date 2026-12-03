import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListUsageForLicenseConfigurationRequestSchema } from '../components'

export const xAmzTargetAwsLicenseManagerListUsageForLicenseConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.ListUsageForLicenseConfiguration',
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
      'x-amz-target': "'AWSLicenseManager.ListUsageForLicenseConfiguration'",
    }),
  ),
  sValidator('json', ListUsageForLicenseConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
