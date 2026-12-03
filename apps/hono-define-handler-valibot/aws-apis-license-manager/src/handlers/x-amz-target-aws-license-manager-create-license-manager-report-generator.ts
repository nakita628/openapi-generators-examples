import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerCreateLicenseManagerReportGeneratorHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerCreateLicenseManagerReportGeneratorHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLicenseManager.CreateLicenseManagerReportGenerator',
    postXAmzTargetAWSLicenseManagerCreateLicenseManagerReportGeneratorHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
