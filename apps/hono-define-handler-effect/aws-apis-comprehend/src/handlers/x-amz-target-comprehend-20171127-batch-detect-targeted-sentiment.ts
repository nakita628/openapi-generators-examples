import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127BatchDetectTargetedSentimentHandler } from '../routes'

export const xAmzTargetComprehend20171127BatchDetectTargetedSentimentHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.BatchDetectTargetedSentiment',
  postXAmzTargetComprehend20171127BatchDetectTargetedSentimentHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
