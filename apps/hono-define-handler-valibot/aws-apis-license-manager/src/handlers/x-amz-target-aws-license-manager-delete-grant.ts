import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerDeleteGrantHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerDeleteGrantHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.DeleteGrant',
  postXAmzTargetAWSLicenseManagerDeleteGrantHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
