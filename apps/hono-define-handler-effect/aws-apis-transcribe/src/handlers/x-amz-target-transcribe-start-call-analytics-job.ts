import { Hono } from 'hono'
import { postXAmzTargetTranscribeStartCallAnalyticsJobHandler } from '../routes'

export const xAmzTargetTranscribeStartCallAnalyticsJobHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.StartCallAnalyticsJob',
  postXAmzTargetTranscribeStartCallAnalyticsJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
