import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerListFailuresForLicenseConfigurationOperationsHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerListFailuresForLicenseConfigurationOperationsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLicenseManager.ListFailuresForLicenseConfigurationOperations',
    postXAmzTargetAWSLicenseManagerListFailuresForLicenseConfigurationOperationsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
