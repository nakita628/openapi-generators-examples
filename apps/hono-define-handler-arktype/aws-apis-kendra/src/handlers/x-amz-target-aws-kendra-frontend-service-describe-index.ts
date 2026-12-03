import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceDescribeIndexHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceDescribeIndexHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.DescribeIndex',
  postXAmzTargetAWSKendraFrontendServiceDescribeIndexHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
