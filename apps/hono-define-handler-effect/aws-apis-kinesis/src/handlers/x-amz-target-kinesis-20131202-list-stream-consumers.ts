import { Hono } from 'hono'
import { postXAmzTargetKinesis20131202ListStreamConsumersHandler } from '../routes'

export const xAmzTargetKinesis20131202ListStreamConsumersHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.ListStreamConsumers',
  postXAmzTargetKinesis20131202ListStreamConsumersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
