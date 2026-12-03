import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerListAssociationsForLicenseConfigurationHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerListAssociationsForLicenseConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLicenseManager.ListAssociationsForLicenseConfiguration',
    postXAmzTargetAWSLicenseManagerListAssociationsForLicenseConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
