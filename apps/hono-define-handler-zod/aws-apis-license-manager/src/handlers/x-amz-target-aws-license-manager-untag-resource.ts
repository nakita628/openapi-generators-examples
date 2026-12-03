import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerUntagResourceHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.UntagResource',
  postXAmzTargetAWSLicenseManagerUntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
