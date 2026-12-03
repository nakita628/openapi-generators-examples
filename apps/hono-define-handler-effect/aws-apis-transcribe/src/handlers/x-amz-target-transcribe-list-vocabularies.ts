import { Hono } from 'hono'
import { postXAmzTargetTranscribeListVocabulariesHandler } from '../routes'

export const xAmzTargetTranscribeListVocabulariesHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.ListVocabularies',
  postXAmzTargetTranscribeListVocabulariesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
