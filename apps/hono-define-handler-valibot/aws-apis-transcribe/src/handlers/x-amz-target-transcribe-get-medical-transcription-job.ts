import { Hono } from 'hono'
import { postXAmzTargetTranscribeGetMedicalTranscriptionJobHandler } from '../routes'

export const xAmzTargetTranscribeGetMedicalTranscriptionJobHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.GetMedicalTranscriptionJob',
  postXAmzTargetTranscribeGetMedicalTranscriptionJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
