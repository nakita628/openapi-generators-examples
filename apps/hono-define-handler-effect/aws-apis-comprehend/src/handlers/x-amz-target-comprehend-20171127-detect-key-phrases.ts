import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127DetectKeyPhrasesHandler } from '../routes'

export const xAmzTargetComprehend20171127DetectKeyPhrasesHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DetectKeyPhrases',
  postXAmzTargetComprehend20171127DetectKeyPhrasesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
