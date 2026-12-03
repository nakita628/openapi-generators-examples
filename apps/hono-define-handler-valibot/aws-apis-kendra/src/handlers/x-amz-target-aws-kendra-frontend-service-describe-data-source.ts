import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceDescribeDataSourceHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceDescribeDataSourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.DescribeDataSource',
  postXAmzTargetAWSKendraFrontendServiceDescribeDataSourceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
