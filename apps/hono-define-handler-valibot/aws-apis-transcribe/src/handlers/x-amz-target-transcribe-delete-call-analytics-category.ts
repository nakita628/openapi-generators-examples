import { Hono } from 'hono'
import { postXAmzTargetTranscribeDeleteCallAnalyticsCategoryHandler } from '../routes'

export const xAmzTargetTranscribeDeleteCallAnalyticsCategoryHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.DeleteCallAnalyticsCategory',
  postXAmzTargetTranscribeDeleteCallAnalyticsCategoryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
