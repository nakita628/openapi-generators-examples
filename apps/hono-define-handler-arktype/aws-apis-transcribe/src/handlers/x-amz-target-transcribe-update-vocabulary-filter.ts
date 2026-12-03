import { Hono } from 'hono'
import { postXAmzTargetTranscribeUpdateVocabularyFilterHandler } from '../routes'

export const xAmzTargetTranscribeUpdateVocabularyFilterHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.UpdateVocabularyFilter',
  postXAmzTargetTranscribeUpdateVocabularyFilterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
