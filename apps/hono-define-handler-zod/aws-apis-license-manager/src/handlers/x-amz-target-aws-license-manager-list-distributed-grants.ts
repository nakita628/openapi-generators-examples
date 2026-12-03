import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerListDistributedGrantsHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerListDistributedGrantsHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.ListDistributedGrants',
  postXAmzTargetAWSLicenseManagerListDistributedGrantsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
