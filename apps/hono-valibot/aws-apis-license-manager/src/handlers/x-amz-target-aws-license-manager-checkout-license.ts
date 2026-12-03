import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CheckoutLicenseRequestSchema } from '../components'

export const xAmzTargetAwsLicenseManagerCheckoutLicenseHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.CheckoutLicense',
  sValidator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSLicenseManager.CheckoutLicense'),
    }),
  ),
  sValidator('json', CheckoutLicenseRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
