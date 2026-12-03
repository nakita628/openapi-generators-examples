import { Hono } from 'hono'
import { postXAmzTargetTranscribeListMedicalVocabulariesHandler } from '../routes'

export const xAmzTargetTranscribeListMedicalVocabulariesHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.ListMedicalVocabularies',
  postXAmzTargetTranscribeListMedicalVocabulariesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
