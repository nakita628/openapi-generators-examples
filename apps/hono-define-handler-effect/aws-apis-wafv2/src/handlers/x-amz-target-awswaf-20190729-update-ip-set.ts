import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729UpdateIPSetHandler } from '../routes'

export const xAmzTargetAwswaf20190729UpdateIpSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.UpdateIPSet',
  postXAmzTargetAWSWAF20190729UpdateIPSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
