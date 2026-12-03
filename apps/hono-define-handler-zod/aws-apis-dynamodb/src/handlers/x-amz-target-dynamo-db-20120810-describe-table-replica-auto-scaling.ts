import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810DescribeTableReplicaAutoScalingHandler } from '../routes'

export const xAmzTargetDynamoDb20120810DescribeTableReplicaAutoScalingHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DescribeTableReplicaAutoScaling',
  postXAmzTargetDynamoDB20120810DescribeTableReplicaAutoScalingHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
