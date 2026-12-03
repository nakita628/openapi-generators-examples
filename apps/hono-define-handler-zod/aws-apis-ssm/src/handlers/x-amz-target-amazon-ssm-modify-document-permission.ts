import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMModifyDocumentPermissionHandler } from '../routes'

export const xAmzTargetAmazonSsmModifyDocumentPermissionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ModifyDocumentPermission',
  postXAmzTargetAmazonSSMModifyDocumentPermissionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
