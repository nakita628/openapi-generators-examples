import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerUpdateLicenseManagerReportGeneratorHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerUpdateLicenseManagerReportGeneratorHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLicenseManager.UpdateLicenseManagerReportGenerator',
    postXAmzTargetAWSLicenseManagerUpdateLicenseManagerReportGeneratorHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
