import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetContainerServiceMetricDataHandler } from '../routes'

export const xAmzTargetLightsail20161128GetContainerServiceMetricDataHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetContainerServiceMetricData',
  postXAmzTargetLightsail20161128GetContainerServiceMetricDataHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
