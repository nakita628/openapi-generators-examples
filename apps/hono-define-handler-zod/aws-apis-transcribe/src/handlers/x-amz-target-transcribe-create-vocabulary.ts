import { Hono } from 'hono'
import { postXAmzTargetTranscribeCreateVocabularyHandler } from '../routes'

export const xAmzTargetTranscribeCreateVocabularyHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.CreateVocabulary',
  postXAmzTargetTranscribeCreateVocabularyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
