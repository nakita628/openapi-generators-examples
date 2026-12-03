import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20150824DeleteIPSetHandler } from '../routes'

export const xAmzTargetAwswaf20150824DeleteIpSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20150824.DeleteIPSet',
  postXAmzTargetAWSWAF20150824DeleteIPSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
