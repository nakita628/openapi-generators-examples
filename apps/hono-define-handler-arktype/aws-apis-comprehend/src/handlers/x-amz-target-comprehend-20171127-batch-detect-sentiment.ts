import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127BatchDetectSentimentHandler } from '../routes'

export const xAmzTargetComprehend20171127BatchDetectSentimentHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.BatchDetectSentiment',
  postXAmzTargetComprehend20171127BatchDetectSentimentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
