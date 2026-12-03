import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127DetectTargetedSentimentHandler } from '../routes'

export const xAmzTargetComprehend20171127DetectTargetedSentimentHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DetectTargetedSentiment',
  postXAmzTargetComprehend20171127DetectTargetedSentimentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
