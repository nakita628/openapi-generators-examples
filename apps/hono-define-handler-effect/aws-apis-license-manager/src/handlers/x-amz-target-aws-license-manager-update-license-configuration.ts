import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerUpdateLicenseConfigurationHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerUpdateLicenseConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.UpdateLicenseConfiguration',
  postXAmzTargetAWSLicenseManagerUpdateLicenseConfigurationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
