import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerGetLicenseManagerReportGeneratorHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerGetLicenseManagerReportGeneratorHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.GetLicenseManagerReportGenerator',
  postXAmzTargetAWSLicenseManagerGetLicenseManagerReportGeneratorHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
