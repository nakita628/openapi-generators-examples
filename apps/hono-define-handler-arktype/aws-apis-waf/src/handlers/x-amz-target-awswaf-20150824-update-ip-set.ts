import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824UpdateIPSetHandler } from '../routes'

export const xAmzTargetAwswaf20150824UpdateIpSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.UpdateIPSet',
  postXAmzTargetAWSWAF20150824UpdateIPSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
