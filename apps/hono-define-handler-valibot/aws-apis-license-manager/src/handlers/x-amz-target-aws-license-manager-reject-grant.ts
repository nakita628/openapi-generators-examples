import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerRejectGrantHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerRejectGrantHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.RejectGrant',
  postXAmzTargetAWSLicenseManagerRejectGrantHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
