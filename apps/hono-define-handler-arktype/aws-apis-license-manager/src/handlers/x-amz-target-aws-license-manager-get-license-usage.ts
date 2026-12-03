import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerGetLicenseUsageHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerGetLicenseUsageHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.GetLicenseUsage',
  postXAmzTargetAWSLicenseManagerGetLicenseUsageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
