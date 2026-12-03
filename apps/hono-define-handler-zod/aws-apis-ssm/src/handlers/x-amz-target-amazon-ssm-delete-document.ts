import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDeleteDocumentHandler } from '../routes'

export const xAmzTargetAmazonSsmDeleteDocumentHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeleteDocument',
  postXAmzTargetAmazonSSMDeleteDocumentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
