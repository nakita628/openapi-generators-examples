import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMUpdateDocumentHandler } from '../routes'

export const xAmzTargetAmazonSsmUpdateDocumentHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdateDocument',
  postXAmzTargetAmazonSSMUpdateDocumentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
