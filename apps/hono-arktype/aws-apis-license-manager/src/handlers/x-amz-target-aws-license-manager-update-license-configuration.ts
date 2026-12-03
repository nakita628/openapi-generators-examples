import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateLicenseConfigurationRequestSchema } from '../components'

export const xAmzTargetAwsLicenseManagerUpdateLicenseConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.UpdateLicenseConfiguration',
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
      'x-amz-target': "'AWSLicenseManager.UpdateLicenseConfiguration'",
    }),
  ),
  sValidator('json', UpdateLicenseConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
