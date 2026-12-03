import { Hono } from 'hono'
import { postXAmzTargetTranscribeCreateCallAnalyticsCategoryHandler } from '../routes'

export const xAmzTargetTranscribeCreateCallAnalyticsCategoryHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.CreateCallAnalyticsCategory',
  postXAmzTargetTranscribeCreateCallAnalyticsCategoryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
