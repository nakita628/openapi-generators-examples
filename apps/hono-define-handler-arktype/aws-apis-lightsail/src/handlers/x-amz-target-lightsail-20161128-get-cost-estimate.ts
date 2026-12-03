import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetCostEstimateHandler } from '../routes'

export const xAmzTargetLightsail20161128GetCostEstimateHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetCostEstimate',
  postXAmzTargetLightsail20161128GetCostEstimateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
