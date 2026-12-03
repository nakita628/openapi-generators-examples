import { Hono } from 'hono'
import { postXAmzTargetTranscribeStartTranscriptionJobHandler } from '../routes'

export const xAmzTargetTranscribeStartTranscriptionJobHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.StartTranscriptionJob',
  postXAmzTargetTranscribeStartTranscriptionJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
