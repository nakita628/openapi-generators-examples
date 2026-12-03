import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDescribeAssociationExecutionTargetsHandler } from '../routes'

export const xAmzTargetAmazonSsmDescribeAssociationExecutionTargetsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DescribeAssociationExecutionTargets',
  postXAmzTargetAmazonSSMDescribeAssociationExecutionTargetsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
