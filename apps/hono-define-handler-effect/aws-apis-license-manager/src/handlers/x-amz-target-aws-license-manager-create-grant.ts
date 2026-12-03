import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerCreateGrantHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerCreateGrantHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.CreateGrant',
  postXAmzTargetAWSLicenseManagerCreateGrantHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
