import { Hono } from 'hono'
import { postXAmzTargetTranscribeUpdateCallAnalyticsCategoryHandler } from '../routes'

export const xAmzTargetTranscribeUpdateCallAnalyticsCategoryHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.UpdateCallAnalyticsCategory',
  postXAmzTargetTranscribeUpdateCallAnalyticsCategoryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
