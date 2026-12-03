import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729CreateAPIKeyHandler } from '../routes'

export const xAmzTargetAwswaf20190729CreateApiKeyHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.CreateAPIKey',
  postXAmzTargetAWSWAF20190729CreateAPIKeyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
