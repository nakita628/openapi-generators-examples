import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127BatchDetectKeyPhrasesHandler } from '../routes'

export const xAmzTargetComprehend20171127BatchDetectKeyPhrasesHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.BatchDetectKeyPhrases',
  postXAmzTargetComprehend20171127BatchDetectKeyPhrasesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
