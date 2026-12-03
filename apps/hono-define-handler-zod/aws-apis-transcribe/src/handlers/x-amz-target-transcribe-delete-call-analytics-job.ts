import { Hono } from 'hono'
import { postXAmzTargetTranscribeDeleteCallAnalyticsJobHandler } from '../routes'

export const xAmzTargetTranscribeDeleteCallAnalyticsJobHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.DeleteCallAnalyticsJob',
  postXAmzTargetTranscribeDeleteCallAnalyticsJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
