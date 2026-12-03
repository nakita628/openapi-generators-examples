import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceDeleteDataSourceHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceDeleteDataSourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.DeleteDataSource',
  postXAmzTargetAWSKendraFrontendServiceDeleteDataSourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
