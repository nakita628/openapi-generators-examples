import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerCreateLicenseConversionTaskForResourceHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerCreateLicenseConversionTaskForResourceHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLicenseManager.CreateLicenseConversionTaskForResource',
    postXAmzTargetAWSLicenseManagerCreateLicenseConversionTaskForResourceHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
