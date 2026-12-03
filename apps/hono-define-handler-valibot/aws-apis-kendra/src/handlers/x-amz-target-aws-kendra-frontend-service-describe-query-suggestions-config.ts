import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsConfigHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceDescribeQuerySuggestionsConfigHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSKendraFrontendService.DescribeQuerySuggestionsConfig',
    postXAmzTargetAWSKendraFrontendServiceDescribeQuerySuggestionsConfigHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
