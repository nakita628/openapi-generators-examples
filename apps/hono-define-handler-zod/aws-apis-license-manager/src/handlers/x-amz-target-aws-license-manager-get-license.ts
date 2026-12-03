import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerGetLicenseHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerGetLicenseHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.GetLicense',
  postXAmzTargetAWSLicenseManagerGetLicenseHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
