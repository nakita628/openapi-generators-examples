import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerCreateTokenHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerCreateTokenHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.CreateToken',
  postXAmzTargetAWSLicenseManagerCreateTokenHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
