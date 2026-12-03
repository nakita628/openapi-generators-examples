import { Hono } from 'hono'
import { postXAmzTargetTranscribeUpdateMedicalVocabularyHandler } from '../routes'

export const xAmzTargetTranscribeUpdateMedicalVocabularyHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.UpdateMedicalVocabulary',
  postXAmzTargetTranscribeUpdateMedicalVocabularyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
