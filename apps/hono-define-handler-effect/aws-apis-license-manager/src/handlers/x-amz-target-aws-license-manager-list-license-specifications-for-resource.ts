import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerListLicenseSpecificationsForResourceHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerListLicenseSpecificationsForResourceHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLicenseManager.ListLicenseSpecificationsForResource',
    postXAmzTargetAWSLicenseManagerListLicenseSpecificationsForResourceHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
