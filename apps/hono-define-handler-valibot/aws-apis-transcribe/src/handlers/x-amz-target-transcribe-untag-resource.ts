import { Hono } from 'hono'
import { postXAmzTargetTranscribeUntagResourceHandler } from '../routes'

export const xAmzTargetTranscribeUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.UntagResource',
  postXAmzTargetTranscribeUntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
