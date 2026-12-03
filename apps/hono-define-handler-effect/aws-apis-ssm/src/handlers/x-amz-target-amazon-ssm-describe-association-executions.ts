import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDescribeAssociationExecutionsHandler } from '../routes'

export const xAmzTargetAmazonSsmDescribeAssociationExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeAssociationExecutions',
  postXAmzTargetAmazonSSMDescribeAssociationExecutionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
