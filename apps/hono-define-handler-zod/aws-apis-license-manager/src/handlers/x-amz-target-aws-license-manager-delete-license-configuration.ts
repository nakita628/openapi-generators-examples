import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerDeleteLicenseConfigurationHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerDeleteLicenseConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.DeleteLicenseConfiguration',
  postXAmzTargetAWSLicenseManagerDeleteLicenseConfigurationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
