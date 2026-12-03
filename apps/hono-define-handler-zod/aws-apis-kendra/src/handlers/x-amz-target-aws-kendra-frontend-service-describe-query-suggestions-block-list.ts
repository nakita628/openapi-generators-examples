import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsBlockListHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceDescribeQuerySuggestionsBlockListHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSKendraFrontendService.DescribeQuerySuggestionsBlockList',
    postXAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsBlockListHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
