import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerDeleteTokenHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerDeleteTokenHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.DeleteToken',
  postXAmzTargetAWSLicenseManagerDeleteTokenHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
