import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerGetGrantHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerGetGrantHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.GetGrant',
  postXAmzTargetAWSLicenseManagerGetGrantHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
