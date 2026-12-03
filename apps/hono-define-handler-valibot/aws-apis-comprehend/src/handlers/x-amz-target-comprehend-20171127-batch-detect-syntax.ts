import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127BatchDetectSyntaxHandler } from '../routes'

export const xAmzTargetComprehend20171127BatchDetectSyntaxHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.BatchDetectSyntax',
  postXAmzTargetComprehend20171127BatchDetectSyntaxHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
