import { Hono } from 'hono'
import { postXAmzTargetAWSLicenseManagerListLicenseConversionTasksHandler } from '../routes'

export const xAmzTargetAwsLicenseManagerListLicenseConversionTasksHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.ListLicenseConversionTasks',
  postXAmzTargetAWSLicenseManagerListLicenseConversionTasksHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
