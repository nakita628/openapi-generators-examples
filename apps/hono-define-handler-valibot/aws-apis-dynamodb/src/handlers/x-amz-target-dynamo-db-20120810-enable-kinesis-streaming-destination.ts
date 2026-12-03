import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810EnableKinesisStreamingDestinationHandler } from '../routes'

export const xAmzTargetDynamoDb20120810EnableKinesisStreamingDestinationHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.EnableKinesisStreamingDestination',
  postXAmzTargetDynamoDB20120810EnableKinesisStreamingDestinationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
