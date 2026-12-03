import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerUpdateLicenseSpecificationsForResourceHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerUpdateLicenseSpecificationsForResourceHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLicenseManager.UpdateLicenseSpecificationsForResource',
    postXAmzTargetAWSLicenseManagerUpdateLicenseSpecificationsForResourceHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
