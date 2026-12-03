import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceUpdateDataSourceHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceUpdateDataSourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.UpdateDataSource',
  postXAmzTargetAWSKendraFrontendServiceUpdateDataSourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
