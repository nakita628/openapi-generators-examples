import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerListLicenseVersionsHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerListLicenseVersionsHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.ListLicenseVersions',
  postXAmzTargetAWSLicenseManagerListLicenseVersionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
