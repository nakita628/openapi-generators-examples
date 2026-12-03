import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127ListEntityRecognizerSummariesHandler } from '../routes'

export const xAmzTargetComprehend20171127ListEntityRecognizerSummariesHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.ListEntityRecognizerSummaries',
  postXAmzTargetComprehend20171127ListEntityRecognizerSummariesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
