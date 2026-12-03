import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729GetDecryptedAPIKeyHandler } from '../routes'

export const xAmzTargetAwswaf20190729GetDecryptedApiKeyHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.GetDecryptedAPIKey',
  postXAmzTargetAWSWAF20190729GetDecryptedAPIKeyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
