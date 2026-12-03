import { Hono } from 'hono'
import { postXAmzTargetTranscribeDeleteTranscriptionJobHandler } from '../routes'

export const xAmzTargetTranscribeDeleteTranscriptionJobHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.DeleteTranscriptionJob',
  postXAmzTargetTranscribeDeleteTranscriptionJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
