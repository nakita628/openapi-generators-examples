import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMListDocumentsHandler } from '../routes'

export const xAmzTargetAmazonSsmListDocumentsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListDocuments',
  postXAmzTargetAmazonSSMListDocumentsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
