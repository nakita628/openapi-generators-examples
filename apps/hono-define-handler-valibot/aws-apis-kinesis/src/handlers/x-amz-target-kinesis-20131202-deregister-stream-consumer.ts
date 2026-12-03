import { Hono } from 'hono'
import { postXAmzTargetKinesis20131202DeregisterStreamConsumerHandler } from '../routes'

export const xAmzTargetKinesis20131202DeregisterStreamConsumerHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.DeregisterStreamConsumer',
  postXAmzTargetKinesis20131202DeregisterStreamConsumerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
