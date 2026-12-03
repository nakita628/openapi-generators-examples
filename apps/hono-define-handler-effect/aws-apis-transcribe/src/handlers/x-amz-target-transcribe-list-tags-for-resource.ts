import { Hono } from 'hono'
import { postXAmzTargetTranscribeListTagsForResourceHandler } from '../routes'

export const xAmzTargetTranscribeListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.ListTagsForResource',
  postXAmzTargetTranscribeListTagsForResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
