import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerListReceivedLicensesForOrganizationHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerListReceivedLicensesForOrganizationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLicenseManager.ListReceivedLicensesForOrganization',
    postXAmzTargetAWSLicenseManagerListReceivedLicensesForOrganizationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
