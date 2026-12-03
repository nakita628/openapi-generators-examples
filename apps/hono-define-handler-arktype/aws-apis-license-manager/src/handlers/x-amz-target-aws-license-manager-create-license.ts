import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerCreateLicenseHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerCreateLicenseHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.CreateLicense',
  postXAmzTargetAWSLicenseManagerCreateLicenseHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
