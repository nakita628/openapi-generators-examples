import { Hono } from 'hono'
import { postXAmzTargetKinesis20131202RegisterStreamConsumerHandler } from '../routes'

export const xAmzTargetKinesis20131202RegisterStreamConsumerHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.RegisterStreamConsumer',
  postXAmzTargetKinesis20131202RegisterStreamConsumerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
