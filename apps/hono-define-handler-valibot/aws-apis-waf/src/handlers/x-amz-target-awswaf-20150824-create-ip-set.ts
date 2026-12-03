import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824CreateIPSetHandler } from '../routes'

export const xAmzTargetAwswaf20150824CreateIpSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.CreateIPSet',
  postXAmzTargetAWSWAF20150824CreateIPSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
