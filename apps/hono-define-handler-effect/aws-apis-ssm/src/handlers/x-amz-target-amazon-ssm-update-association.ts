import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMUpdateAssociationHandler } from '../routes'

export const xAmzTargetAmazonSsmUpdateAssociationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdateAssociation',
  postXAmzTargetAmazonSSMUpdateAssociationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
