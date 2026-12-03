import { Hono } from 'hono'
import { postXAmzTargetTranscribeGetCallAnalyticsJobHandler } from '../routes'

export const xAmzTargetTranscribeGetCallAnalyticsJobHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.GetCallAnalyticsJob',
  postXAmzTargetTranscribeGetCallAnalyticsJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
