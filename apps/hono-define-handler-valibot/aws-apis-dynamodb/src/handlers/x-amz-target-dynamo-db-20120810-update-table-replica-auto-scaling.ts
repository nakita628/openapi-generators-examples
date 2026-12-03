import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810UpdateTableReplicaAutoScalingHandler } from '../routes'

export const xAmzTargetDynamoDb20120810UpdateTableReplicaAutoScalingHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.UpdateTableReplicaAutoScaling',
  postXAmzTargetDynamoDB20120810UpdateTableReplicaAutoScalingHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
