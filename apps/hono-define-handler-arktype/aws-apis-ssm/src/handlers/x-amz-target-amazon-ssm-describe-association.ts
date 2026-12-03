import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDescribeAssociationHandler } from '../routes'

export const xAmzTargetAmazonSsmDescribeAssociationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeAssociation',
  postXAmzTargetAmazonSSMDescribeAssociationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
