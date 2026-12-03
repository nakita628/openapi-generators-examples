import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerDeleteLicenseHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerDeleteLicenseHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.DeleteLicense',
  postXAmzTargetAWSLicenseManagerDeleteLicenseHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
