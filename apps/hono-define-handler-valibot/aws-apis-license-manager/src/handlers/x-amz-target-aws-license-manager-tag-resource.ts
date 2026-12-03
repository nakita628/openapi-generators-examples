import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerTagResourceHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.TagResource',
  postXAmzTargetAWSLicenseManagerTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
