import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127DetectSentimentHandler } from '../routes'

export const xAmzTargetComprehend20171127DetectSentimentHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DetectSentiment',
  postXAmzTargetComprehend20171127DetectSentimentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
