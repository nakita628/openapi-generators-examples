import { Hono } from 'hono'
import { postXAmzTargetTranscribeGetVocabularyFilterHandler } from '../routes'

export const xAmzTargetTranscribeGetVocabularyFilterHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.GetVocabularyFilter',
  postXAmzTargetTranscribeGetVocabularyFilterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
