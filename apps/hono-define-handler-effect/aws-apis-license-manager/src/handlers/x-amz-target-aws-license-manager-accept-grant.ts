import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerAcceptGrantHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerAcceptGrantHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.AcceptGrant',
  postXAmzTargetAWSLicenseManagerAcceptGrantHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
