import { Hono } from 'hono'
import { postXAmzTargetTranscribeDeleteVocabularyFilterHandler } from '../routes'

export const xAmzTargetTranscribeDeleteVocabularyFilterHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.DeleteVocabularyFilter',
  postXAmzTargetTranscribeDeleteVocabularyFilterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
