import { Hono } from 'hono'
import { postXAmzTargetTranscribeListVocabularyFiltersHandler } from '../routes'

export const xAmzTargetTranscribeListVocabularyFiltersHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.ListVocabularyFilters',
  postXAmzTargetTranscribeListVocabularyFiltersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
