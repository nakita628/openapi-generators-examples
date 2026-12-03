import { Hono } from 'hono'
import { postXAmzTargetAWSWAF20190729ListMobileSdkReleasesHandler } from '../routes'

export const xAmzTargetAwswaf20190729ListMobileSdkReleasesHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.ListMobileSdkReleases',
  postXAmzTargetAWSWAF20190729ListMobileSdkReleasesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
