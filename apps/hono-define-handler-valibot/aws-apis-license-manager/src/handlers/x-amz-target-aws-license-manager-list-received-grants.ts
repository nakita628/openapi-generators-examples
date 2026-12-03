import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerListReceivedGrantsHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerListReceivedGrantsHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.ListReceivedGrants',
  postXAmzTargetAWSLicenseManagerListReceivedGrantsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
