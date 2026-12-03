import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerListTagsForResourceHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.ListTagsForResource',
  postXAmzTargetAWSLicenseManagerListTagsForResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
