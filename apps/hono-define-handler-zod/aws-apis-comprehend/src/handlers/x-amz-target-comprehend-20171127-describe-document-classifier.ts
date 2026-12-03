import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127DescribeDocumentClassifierHandler } from '../routes'

export const xAmzTargetComprehend20171127DescribeDocumentClassifierHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DescribeDocumentClassifier',
  postXAmzTargetComprehend20171127DescribeDocumentClassifierHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
