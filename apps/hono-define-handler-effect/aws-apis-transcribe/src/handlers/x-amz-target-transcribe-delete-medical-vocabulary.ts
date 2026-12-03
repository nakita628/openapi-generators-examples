import { Hono } from 'hono'
import { postXAmzTargetTranscribeDeleteMedicalVocabularyHandler } from '../routes'

export const xAmzTargetTranscribeDeleteMedicalVocabularyHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.DeleteMedicalVocabulary',
  postXAmzTargetTranscribeDeleteMedicalVocabularyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
