import { Hono } from 'hono'
import { postXAmzTargetTranscribeGetTranscriptionJobHandler } from '../routes'

export const xAmzTargetTranscribeGetTranscriptionJobHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.GetTranscriptionJob',
  postXAmzTargetTranscribeGetTranscriptionJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
