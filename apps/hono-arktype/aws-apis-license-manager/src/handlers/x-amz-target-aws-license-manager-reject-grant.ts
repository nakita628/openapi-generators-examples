import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RejectGrantRequestSchema } from '../components'

export const xAmzTargetAwsLicenseManagerRejectGrantHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.RejectGrant',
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
      'x-amz-target': "'AWSLicenseManager.RejectGrant'",
    }),
  ),
  sValidator('json', RejectGrantRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
