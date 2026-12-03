import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729ListAPIKeysHandler } from '../routes'

export const xAmzTargetAwswaf20190729ListApiKeysHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.ListAPIKeys',
  postXAmzTargetAWSWAF20190729ListAPIKeysHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
