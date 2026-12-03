import { Hono } from 'hono'
import { postXAmzTargetTranscribeGetCallAnalyticsCategoryHandler } from '../routes'

export const xAmzTargetTranscribeGetCallAnalyticsCategoryHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.GetCallAnalyticsCategory',
  postXAmzTargetTranscribeGetCallAnalyticsCategoryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
