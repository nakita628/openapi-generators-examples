import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceGetQuerySuggestionsHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceGetQuerySuggestionsHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.GetQuerySuggestions',
  postXAmzTargetAWSKendraFrontendServiceGetQuerySuggestionsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
