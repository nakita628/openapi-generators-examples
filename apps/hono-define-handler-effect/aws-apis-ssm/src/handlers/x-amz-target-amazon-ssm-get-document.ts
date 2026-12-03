import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMGetDocumentHandler } from '../routes'

export const xAmzTargetAmazonSsmGetDocumentHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetDocument',
  postXAmzTargetAmazonSSMGetDocumentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
