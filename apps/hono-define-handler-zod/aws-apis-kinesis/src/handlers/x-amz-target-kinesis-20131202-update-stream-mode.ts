import { Hono } from 'hono'
import { postXAmzTargetKinesis20131202UpdateStreamModeHandler } from '../routes'

export const xAmzTargetKinesis20131202UpdateStreamModeHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.UpdateStreamMode',
  postXAmzTargetKinesis20131202UpdateStreamModeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
