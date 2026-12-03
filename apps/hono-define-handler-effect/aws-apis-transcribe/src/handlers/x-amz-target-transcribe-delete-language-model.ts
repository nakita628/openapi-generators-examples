import { Hono } from 'hono'
import { postXAmzTargetTranscribeDeleteLanguageModelHandler } from '../routes'

export const xAmzTargetTranscribeDeleteLanguageModelHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.DeleteLanguageModel',
  postXAmzTargetTranscribeDeleteLanguageModelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
