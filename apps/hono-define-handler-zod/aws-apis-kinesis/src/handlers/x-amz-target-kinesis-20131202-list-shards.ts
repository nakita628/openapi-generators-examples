import { Hono } from 'hono'
import { postXAmzTargetKinesis20131202ListShardsHandler } from '../routes'

export const xAmzTargetKinesis20131202ListShardsHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.ListShards',
  postXAmzTargetKinesis20131202ListShardsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
