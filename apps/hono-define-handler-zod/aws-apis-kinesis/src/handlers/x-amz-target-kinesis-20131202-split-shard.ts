import { Hono } from 'hono'
import { postXAmzTargetKinesis20131202SplitShardHandler } from '../routes'

export const xAmzTargetKinesis20131202SplitShardHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.SplitShard',
  postXAmzTargetKinesis20131202SplitShardHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
