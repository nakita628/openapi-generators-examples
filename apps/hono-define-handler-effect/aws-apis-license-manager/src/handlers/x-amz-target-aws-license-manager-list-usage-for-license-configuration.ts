import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerListUsageForLicenseConfigurationHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerListUsageForLicenseConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.ListUsageForLicenseConfiguration',
  postXAmzTargetAWSLicenseManagerListUsageForLicenseConfigurationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
