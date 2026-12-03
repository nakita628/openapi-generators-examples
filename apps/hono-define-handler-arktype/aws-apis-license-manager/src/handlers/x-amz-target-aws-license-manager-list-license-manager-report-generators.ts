import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerListLicenseManagerReportGeneratorsHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerListLicenseManagerReportGeneratorsHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.ListLicenseManagerReportGenerators',
  postXAmzTargetAWSLicenseManagerListLicenseManagerReportGeneratorsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
