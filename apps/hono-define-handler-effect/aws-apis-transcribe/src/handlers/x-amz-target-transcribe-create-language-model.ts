import { Hono } from 'hono'
import { postXAmzTargetTranscribeCreateLanguageModelHandler } from '../routes'

export const xAmzTargetTranscribeCreateLanguageModelHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.CreateLanguageModel',
  postXAmzTargetTranscribeCreateLanguageModelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
