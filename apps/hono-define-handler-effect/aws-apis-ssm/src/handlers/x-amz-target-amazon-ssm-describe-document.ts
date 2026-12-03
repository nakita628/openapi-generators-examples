import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDescribeDocumentHandler } from '../routes'

export const xAmzTargetAmazonSsmDescribeDocumentHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeDocument',
  postXAmzTargetAmazonSSMDescribeDocumentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
