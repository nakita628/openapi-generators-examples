import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateLicenseRequestSchema } from '../components'

export const xAmzTargetAwsLicenseManagerCreateLicenseHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.CreateLicense',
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
      'x-amz-target': "'AWSLicenseManager.CreateLicense'",
    }),
  ),
  sValidator('json', CreateLicenseRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
