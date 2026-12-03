import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerListReceivedGrantsForOrganizationHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerListReceivedGrantsForOrganizationHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.ListReceivedGrantsForOrganization',
  postXAmzTargetAWSLicenseManagerListReceivedGrantsForOrganizationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
