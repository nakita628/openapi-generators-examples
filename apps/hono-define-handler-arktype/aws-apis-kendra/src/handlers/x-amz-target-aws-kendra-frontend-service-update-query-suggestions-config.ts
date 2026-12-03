import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsConfigHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceUpdateQuerySuggestionsConfigHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSKendraFrontendService.UpdateQuerySuggestionsConfig',
    postXAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsConfigHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
