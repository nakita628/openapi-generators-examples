import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerListTokensHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerListTokensHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.ListTokens',
  postXAmzTargetAWSLicenseManagerListTokensHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
