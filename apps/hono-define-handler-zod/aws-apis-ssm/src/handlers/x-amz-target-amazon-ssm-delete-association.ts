import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDeleteAssociationHandler } from '../routes'

export const xAmzTargetAmazonSsmDeleteAssociationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeleteAssociation',
  postXAmzTargetAmazonSSMDeleteAssociationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
