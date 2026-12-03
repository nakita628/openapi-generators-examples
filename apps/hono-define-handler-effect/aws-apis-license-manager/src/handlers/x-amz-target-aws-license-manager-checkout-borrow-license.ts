import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerCheckoutBorrowLicenseHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerCheckoutBorrowLicenseHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.CheckoutBorrowLicense',
  postXAmzTargetAWSLicenseManagerCheckoutBorrowLicenseHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
