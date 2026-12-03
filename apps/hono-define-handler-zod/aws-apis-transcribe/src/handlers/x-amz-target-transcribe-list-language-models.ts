import { Hono } from 'hono'
import { postXAmzTargetTranscribeListLanguageModelsHandler } from '../routes'

export const xAmzTargetTranscribeListLanguageModelsHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.ListLanguageModels',
  postXAmzTargetTranscribeListLanguageModelsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
