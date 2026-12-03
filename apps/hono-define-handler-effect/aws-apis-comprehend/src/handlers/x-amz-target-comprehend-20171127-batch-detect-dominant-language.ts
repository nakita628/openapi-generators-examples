import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127BatchDetectDominantLanguageHandler } from '../routes'

export const xAmzTargetComprehend20171127BatchDetectDominantLanguageHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.BatchDetectDominantLanguage',
  postXAmzTargetComprehend20171127BatchDetectDominantLanguageHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
