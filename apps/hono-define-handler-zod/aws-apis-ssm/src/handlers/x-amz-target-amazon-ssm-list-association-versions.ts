import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMListAssociationVersionsHandler } from '../routes'

export const xAmzTargetAmazonSsmListAssociationVersionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListAssociationVersions',
  postXAmzTargetAmazonSSMListAssociationVersionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
