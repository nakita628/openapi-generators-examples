import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CheckoutBorrowLicenseRequestSchema } from '../components'

export const xAmzTargetAwsLicenseManagerCheckoutBorrowLicenseHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.CheckoutBorrowLicense',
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
      'x-amz-target': "'AWSLicenseManager.CheckoutBorrowLicense'",
    }),
  ),
  sValidator('json', CheckoutBorrowLicenseRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
