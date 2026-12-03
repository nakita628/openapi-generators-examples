import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsBlockListHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceUpdateQuerySuggestionsBlockListHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSKendraFrontendService.UpdateQuerySuggestionsBlockList',
    postXAmzTargetAWSKendraFrontendServiceUpdateQuerySuggestionsBlockListHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
