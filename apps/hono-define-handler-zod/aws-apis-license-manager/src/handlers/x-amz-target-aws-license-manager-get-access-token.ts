import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerGetAccessTokenHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerGetAccessTokenHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.GetAccessToken',
  postXAmzTargetAWSLicenseManagerGetAccessTokenHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
