import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceDeleteQuerySuggestionsBlockListHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceDeleteQuerySuggestionsBlockListHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSKendraFrontendService.DeleteQuerySuggestionsBlockList',
    postXAmzTargetAWSKendraFrontendServiceDeleteQuerySuggestionsBlockListHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
