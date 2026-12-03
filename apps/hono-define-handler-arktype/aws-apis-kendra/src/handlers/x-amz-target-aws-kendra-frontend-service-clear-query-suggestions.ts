import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceClearQuerySuggestionsHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceClearQuerySuggestionsHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.ClearQuerySuggestions',
  postXAmzTargetAWSKendraFrontendServiceClearQuerySuggestionsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
