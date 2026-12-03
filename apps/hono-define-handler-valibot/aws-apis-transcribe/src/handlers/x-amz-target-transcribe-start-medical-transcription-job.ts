import { Hono } from 'hono'
import { postXAmzTargetTranscribeStartMedicalTranscriptionJobHandler } from '../routes'

export const xAmzTargetTranscribeStartMedicalTranscriptionJobHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.StartMedicalTranscriptionJob',
  postXAmzTargetTranscribeStartMedicalTranscriptionJobHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
