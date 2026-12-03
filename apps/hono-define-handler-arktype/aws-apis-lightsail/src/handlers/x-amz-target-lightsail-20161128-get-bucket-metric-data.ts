import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetBucketMetricDataHandler } from '../routes'

export const xAmzTargetLightsail20161128GetBucketMetricDataHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetBucketMetricData',
  postXAmzTargetLightsail20161128GetBucketMetricDataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
