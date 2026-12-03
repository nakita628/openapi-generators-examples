import { Hono } from 'hono'
import { postXAmzTargetTranscribeListTranscriptionJobsHandler } from '../routes'

export const xAmzTargetTranscribeListTranscriptionJobsHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.ListTranscriptionJobs',
  postXAmzTargetTranscribeListTranscriptionJobsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
