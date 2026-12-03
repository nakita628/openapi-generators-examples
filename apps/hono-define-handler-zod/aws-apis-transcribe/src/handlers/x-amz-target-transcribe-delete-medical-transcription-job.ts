import { Hono } from 'hono'
import { postXAmzTargetTranscribeDeleteMedicalTranscriptionJobHandler } from '../routes'

export const xAmzTargetTranscribeDeleteMedicalTranscriptionJobHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.DeleteMedicalTranscriptionJob',
  postXAmzTargetTranscribeDeleteMedicalTranscriptionJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
