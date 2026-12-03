import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetInstanceMetricDataHandler } from '../routes'

export const xAmzTargetLightsail20161128GetInstanceMetricDataHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetInstanceMetricData',
  postXAmzTargetLightsail20161128GetInstanceMetricDataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
