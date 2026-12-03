import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729GetMobileSdkReleaseHandler } from '../routes'

export const xAmzTargetAwswaf20190729GetMobileSdkReleaseHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.GetMobileSdkRelease',
  postXAmzTargetAWSWAF20190729GetMobileSdkReleaseHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
