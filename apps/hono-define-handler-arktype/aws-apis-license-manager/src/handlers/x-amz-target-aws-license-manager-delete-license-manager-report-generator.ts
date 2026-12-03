import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerDeleteLicenseManagerReportGeneratorHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerDeleteLicenseManagerReportGeneratorHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLicenseManager.DeleteLicenseManagerReportGenerator',
    postXAmzTargetAWSLicenseManagerDeleteLicenseManagerReportGeneratorHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
