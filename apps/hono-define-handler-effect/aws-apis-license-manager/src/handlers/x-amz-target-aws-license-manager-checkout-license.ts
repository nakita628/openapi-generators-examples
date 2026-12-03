import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerCheckoutLicenseHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerCheckoutLicenseHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.CheckoutLicense',
  postXAmzTargetAWSLicenseManagerCheckoutLicenseHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
