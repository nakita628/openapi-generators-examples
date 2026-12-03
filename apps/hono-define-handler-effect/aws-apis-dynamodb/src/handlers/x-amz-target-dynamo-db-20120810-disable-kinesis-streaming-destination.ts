import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810DisableKinesisStreamingDestinationHandler } from '../routes'

export const xAmzTargetDynamoDb20120810DisableKinesisStreamingDestinationHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DisableKinesisStreamingDestination',
  postXAmzTargetDynamoDB20120810DisableKinesisStreamingDestinationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
