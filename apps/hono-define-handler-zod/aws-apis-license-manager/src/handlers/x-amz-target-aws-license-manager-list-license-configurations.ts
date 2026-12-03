import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerListLicenseConfigurationsHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerListLicenseConfigurationsHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.ListLicenseConfigurations',
  postXAmzTargetAWSLicenseManagerListLicenseConfigurationsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
