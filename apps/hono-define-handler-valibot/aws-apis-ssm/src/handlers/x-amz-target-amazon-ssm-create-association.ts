import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMCreateAssociationHandler } from '../routes'

export const xAmzTargetAmazonSsmCreateAssociationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.CreateAssociation',
  postXAmzTargetAmazonSSMCreateAssociationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
