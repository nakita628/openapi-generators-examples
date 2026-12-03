import { Hono } from 'hono'
import { postXAmzTargetTranscribeDescribeLanguageModelHandler } from '../routes'

export const xAmzTargetTranscribeDescribeLanguageModelHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.DescribeLanguageModel',
  postXAmzTargetTranscribeDescribeLanguageModelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
