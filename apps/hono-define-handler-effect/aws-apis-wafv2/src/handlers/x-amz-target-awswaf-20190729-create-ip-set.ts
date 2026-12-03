import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729CreateIPSetHandler } from '../routes'

export const xAmzTargetAwswaf20190729CreateIpSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.CreateIPSet',
  postXAmzTargetAWSWAF20190729CreateIPSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
