import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMUpdateDocumentDefaultVersionHandler } from '../routes'

export const xAmzTargetAmazonSsmUpdateDocumentDefaultVersionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdateDocumentDefaultVersion',
  postXAmzTargetAmazonSSMUpdateDocumentDefaultVersionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
