import { Hono } from 'hono'
import { postXAmzTargetTranscribeUpdateVocabularyHandler } from '../routes'

export const xAmzTargetTranscribeUpdateVocabularyHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.UpdateVocabulary',
  postXAmzTargetTranscribeUpdateVocabularyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
