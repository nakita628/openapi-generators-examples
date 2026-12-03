import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127CreateEntityRecognizerHandler } from '../routes'

export const xAmzTargetComprehend20171127CreateEntityRecognizerHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.CreateEntityRecognizer',
  postXAmzTargetComprehend20171127CreateEntityRecognizerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
