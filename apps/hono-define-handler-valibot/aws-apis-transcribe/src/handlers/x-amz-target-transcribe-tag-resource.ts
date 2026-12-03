import { Hono } from 'hono'
import { postXAmzTargetTranscribeTagResourceHandler } from '../routes'

export const xAmzTargetTranscribeTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.TagResource',
  postXAmzTargetTranscribeTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
