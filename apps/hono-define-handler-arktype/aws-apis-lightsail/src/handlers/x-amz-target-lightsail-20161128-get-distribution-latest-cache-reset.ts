import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetDistributionLatestCacheResetHandler } from '../routes'

export const xAmzTargetLightsail20161128GetDistributionLatestCacheResetHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetDistributionLatestCacheReset',
  postXAmzTargetLightsail20161128GetDistributionLatestCacheResetHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
