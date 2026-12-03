import { Hono } from 'hono'
import { postXAmzTargetDynamoDB20120810DescribeKinesisStreamingDestinationHandler } from '../routes'

export const xAmzTargetDynamoDb20120810DescribeKinesisStreamingDestinationHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DescribeKinesisStreamingDestination',
  postXAmzTargetDynamoDB20120810DescribeKinesisStreamingDestinationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
