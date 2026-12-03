import { Hono } from 'hono'
import { postXAmzTargetTranscribeCreateMedicalVocabularyHandler } from '../routes'

export const xAmzTargetTranscribeCreateMedicalVocabularyHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.CreateMedicalVocabulary',
  postXAmzTargetTranscribeCreateMedicalVocabularyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
