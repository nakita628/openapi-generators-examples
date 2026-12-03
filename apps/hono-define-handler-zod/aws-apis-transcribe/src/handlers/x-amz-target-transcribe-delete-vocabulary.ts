import { Hono } from 'hono'
import { postXAmzTargetTranscribeDeleteVocabularyHandler } from '../routes'

export const xAmzTargetTranscribeDeleteVocabularyHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.DeleteVocabulary',
  postXAmzTargetTranscribeDeleteVocabularyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
