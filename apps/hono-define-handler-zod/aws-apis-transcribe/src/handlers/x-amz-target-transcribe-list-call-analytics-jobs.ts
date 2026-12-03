import { Hono } from 'hono'
import { postXAmzTargetTranscribeListCallAnalyticsJobsHandler } from '../routes'

export const xAmzTargetTranscribeListCallAnalyticsJobsHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.ListCallAnalyticsJobs',
  postXAmzTargetTranscribeListCallAnalyticsJobsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
