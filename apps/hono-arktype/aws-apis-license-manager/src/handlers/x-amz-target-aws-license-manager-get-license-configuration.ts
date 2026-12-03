import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetLicenseConfigurationRequestSchema } from '../components'

export const xAmzTargetAwsLicenseManagerGetLicenseConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.GetLicenseConfiguration',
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
      'x-amz-target': "'AWSLicenseManager.GetLicenseConfiguration'",
    }),
  ),
  sValidator('json', GetLicenseConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
