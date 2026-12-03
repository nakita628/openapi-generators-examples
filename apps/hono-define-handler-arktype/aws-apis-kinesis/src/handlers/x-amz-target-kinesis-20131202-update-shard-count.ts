import { Hono } from 'hono'
import { postXAmzTargetKinesis20131202UpdateShardCountHandler } from '../routes'

export const xAmzTargetKinesis20131202UpdateShardCountHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.UpdateShardCount',
  postXAmzTargetKinesis20131202UpdateShardCountHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
