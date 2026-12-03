import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824GetIPSetHandler } from '../routes'

export const xAmzTargetAwswaf20150824GetIpSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.GetIPSet',
  postXAmzTargetAWSWAF20150824GetIPSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
