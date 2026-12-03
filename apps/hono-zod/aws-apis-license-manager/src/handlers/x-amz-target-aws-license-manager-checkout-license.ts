import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CheckoutLicenseRequestSchema } from '../components'

export const xAmzTargetAwsLicenseManagerCheckoutLicenseHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.CheckoutLicense',
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSLicenseManager.CheckoutLicense'),
    }),
  ),
  sValidator('json', CheckoutLicenseRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
