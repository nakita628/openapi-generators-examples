import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729DeleteIPSetHandler } from '../routes'

export const xAmzTargetAwswaf20190729DeleteIpSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.DeleteIPSet',
  postXAmzTargetAWSWAF20190729DeleteIPSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
