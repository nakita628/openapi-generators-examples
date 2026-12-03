import { Hono } from 'hono'
import { postXAmzTargetComprehend20171127DescribeDocumentClassificationJobHandler } from '../routes'

export const xAmzTargetComprehend20171127DescribeDocumentClassificationJobHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DescribeDocumentClassificationJob',
  postXAmzTargetComprehend20171127DescribeDocumentClassificationJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
