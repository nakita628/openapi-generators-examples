import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMListDocumentVersionsHandler } from '../routes'

export const xAmzTargetAmazonSsmListDocumentVersionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListDocumentVersions',
  postXAmzTargetAmazonSSMListDocumentVersionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
