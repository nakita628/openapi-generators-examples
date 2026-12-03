import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerGetLicenseConfigurationHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerGetLicenseConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.GetLicenseConfiguration',
  postXAmzTargetAWSLicenseManagerGetLicenseConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
