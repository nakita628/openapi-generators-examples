import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127DetectSyntaxHandler } from '../routes'

export const xAmzTargetComprehend20171127DetectSyntaxHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DetectSyntax',
  postXAmzTargetComprehend20171127DetectSyntaxHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
