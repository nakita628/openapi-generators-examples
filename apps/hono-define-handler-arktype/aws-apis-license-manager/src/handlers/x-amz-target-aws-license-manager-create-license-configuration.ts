import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerCreateLicenseConfigurationHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerCreateLicenseConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.CreateLicenseConfiguration',
  postXAmzTargetAWSLicenseManagerCreateLicenseConfigurationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
