import { Hono } from 'hono'
import { postXAmzTargetKinesis20131202MergeShardsHandler } from '../routes'

export const xAmzTargetKinesis20131202MergeShardsHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.MergeShards',
  postXAmzTargetKinesis20131202MergeShardsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
