import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListLicenseConfigurationsRequestSchema } from '../components'

export const xAmzTargetAwsLicenseManagerListLicenseConfigurationsHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.ListLicenseConfigurations',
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
      'x-amz-target': "'AWSLicenseManager.ListLicenseConfigurations'",
    }),
  ),
  sValidator('json', ListLicenseConfigurationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
