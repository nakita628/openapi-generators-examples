import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceListQuerySuggestionsBlockListsHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceListQuerySuggestionsBlockListsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSKendraFrontendService.ListQuerySuggestionsBlockLists',
    postXAmzTargetAWSKendraFrontendServiceListQuerySuggestionsBlockListsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
