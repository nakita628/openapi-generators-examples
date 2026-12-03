import { Hono } from 'hono'
import { postXAmzTargetKinesis20131202DescribeStreamConsumerHandler } from '../routes'

export const xAmzTargetKinesis20131202DescribeStreamConsumerHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.DescribeStreamConsumer',
  postXAmzTargetKinesis20131202DescribeStreamConsumerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
