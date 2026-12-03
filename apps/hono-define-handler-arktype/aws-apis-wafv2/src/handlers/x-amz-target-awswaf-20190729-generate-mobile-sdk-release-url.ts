import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729GenerateMobileSdkReleaseUrlHandler } from '../routes'

export const xAmzTargetAwswaf20190729GenerateMobileSdkReleaseUrlHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.GenerateMobileSdkReleaseUrl',
  postXAmzTargetAWSWAF20190729GenerateMobileSdkReleaseUrlHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
