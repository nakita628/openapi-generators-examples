import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDescribeDocumentPermissionHandler } from '../routes'

export const xAmzTargetAmazonSsmDescribeDocumentPermissionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeDocumentPermission',
  postXAmzTargetAmazonSSMDescribeDocumentPermissionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
