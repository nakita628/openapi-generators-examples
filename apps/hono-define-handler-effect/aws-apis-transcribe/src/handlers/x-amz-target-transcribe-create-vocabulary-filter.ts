import { Hono } from 'hono'
import { postXAmzTargetTranscribeCreateVocabularyFilterHandler } from '../routes'

export const xAmzTargetTranscribeCreateVocabularyFilterHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.CreateVocabularyFilter',
  postXAmzTargetTranscribeCreateVocabularyFilterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
