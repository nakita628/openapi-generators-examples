import { Hono } from 'hono'
import { postXAmzTargetKinesis20131202GetShardIteratorHandler } from '../routes'

export const xAmzTargetKinesis20131202GetShardIteratorHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.GetShardIterator',
  postXAmzTargetKinesis20131202GetShardIteratorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
