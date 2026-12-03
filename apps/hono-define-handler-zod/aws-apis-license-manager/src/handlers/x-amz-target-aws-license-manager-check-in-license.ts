import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerCheckInLicenseHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerCheckInLicenseHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.CheckInLicense',
  postXAmzTargetAWSLicenseManagerCheckInLicenseHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
