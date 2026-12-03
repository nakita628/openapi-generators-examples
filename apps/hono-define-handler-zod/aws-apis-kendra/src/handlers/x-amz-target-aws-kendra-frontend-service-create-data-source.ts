import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceCreateDataSourceHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceCreateDataSourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.CreateDataSource',
  postXAmzTargetAWSKendraFrontendServiceCreateDataSourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
