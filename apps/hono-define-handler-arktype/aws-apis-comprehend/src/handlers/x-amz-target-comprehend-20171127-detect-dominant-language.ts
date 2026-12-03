import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127DetectDominantLanguageHandler } from '../routes'

export const xAmzTargetComprehend20171127DetectDominantLanguageHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DetectDominantLanguage',
  postXAmzTargetComprehend20171127DetectDominantLanguageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
