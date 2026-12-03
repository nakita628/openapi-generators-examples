import { Hono } from 'hono'
import { postXAmzTargetTranscribeGetMedicalVocabularyHandler } from '../routes'

export const xAmzTargetTranscribeGetMedicalVocabularyHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.GetMedicalVocabulary',
  postXAmzTargetTranscribeGetMedicalVocabularyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
