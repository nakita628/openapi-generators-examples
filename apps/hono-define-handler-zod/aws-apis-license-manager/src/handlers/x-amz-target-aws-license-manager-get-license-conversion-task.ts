import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerGetLicenseConversionTaskHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerGetLicenseConversionTaskHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.GetLicenseConversionTask',
  postXAmzTargetAWSLicenseManagerGetLicenseConversionTaskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
