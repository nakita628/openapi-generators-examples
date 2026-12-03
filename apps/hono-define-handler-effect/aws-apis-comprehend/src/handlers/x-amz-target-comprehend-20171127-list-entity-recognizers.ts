import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127ListEntityRecognizersHandler } from '../routes'

export const xAmzTargetComprehend20171127ListEntityRecognizersHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.ListEntityRecognizers',
  postXAmzTargetComprehend20171127ListEntityRecognizersHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
