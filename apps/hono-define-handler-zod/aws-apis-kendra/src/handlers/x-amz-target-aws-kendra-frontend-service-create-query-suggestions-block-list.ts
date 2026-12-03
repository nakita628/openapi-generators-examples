import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceCreateQuerySuggestionsBlockListHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceCreateQuerySuggestionsBlockListHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSKendraFrontendService.CreateQuerySuggestionsBlockList',
    postXAmzTargetAWSKendraFrontendServiceCreateQuerySuggestionsBlockListHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
