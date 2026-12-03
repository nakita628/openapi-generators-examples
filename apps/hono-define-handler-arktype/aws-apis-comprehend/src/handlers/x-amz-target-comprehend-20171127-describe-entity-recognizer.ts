import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127DescribeEntityRecognizerHandler } from '../routes'

export const xAmzTargetComprehend20171127DescribeEntityRecognizerHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DescribeEntityRecognizer',
  postXAmzTargetComprehend20171127DescribeEntityRecognizerHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
