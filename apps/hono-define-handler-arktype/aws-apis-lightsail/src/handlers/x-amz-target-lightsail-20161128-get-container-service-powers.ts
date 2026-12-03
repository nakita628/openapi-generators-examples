import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetContainerServicePowersHandler } from '../routes'

export const xAmzTargetLightsail20161128GetContainerServicePowersHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetContainerServicePowers',
  postXAmzTargetLightsail20161128GetContainerServicePowersHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
