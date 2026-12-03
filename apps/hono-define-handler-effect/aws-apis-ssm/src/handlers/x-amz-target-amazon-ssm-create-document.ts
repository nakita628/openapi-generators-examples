import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMCreateDocumentHandler } from '../routes'

export const xAmzTargetAmazonSsmCreateDocumentHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.CreateDocument',
  postXAmzTargetAmazonSSMCreateDocumentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
