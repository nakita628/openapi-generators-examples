import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729CheckCapacityHandler } from '../routes'

export const xAmzTargetAwswaf20190729CheckCapacityHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.CheckCapacity',
  postXAmzTargetAWSWAF20190729CheckCapacityHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
