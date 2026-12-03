import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetDistributionMetricDataHandler } from '../routes'

export const xAmzTargetLightsail20161128GetDistributionMetricDataHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetDistributionMetricData',
  postXAmzTargetLightsail20161128GetDistributionMetricDataHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
