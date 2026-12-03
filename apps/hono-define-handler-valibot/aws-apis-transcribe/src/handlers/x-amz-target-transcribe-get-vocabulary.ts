import { Hono } from 'hono'
import { postXAmzTargetTranscribeGetVocabularyHandler } from '../routes'

export const xAmzTargetTranscribeGetVocabularyHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.GetVocabulary',
  postXAmzTargetTranscribeGetVocabularyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
