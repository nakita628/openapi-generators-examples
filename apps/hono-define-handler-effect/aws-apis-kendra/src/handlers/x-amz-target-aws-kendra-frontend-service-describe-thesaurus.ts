import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceDescribeThesaurusHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceDescribeThesaurusHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.DescribeThesaurus',
  postXAmzTargetAWSKendraFrontendServiceDescribeThesaurusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
