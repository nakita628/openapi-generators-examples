import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128CreateCloudFormationStackHandler } from '../routes'

export const xAmzTargetLightsail20161128CreateCloudFormationStackHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.CreateCloudFormationStack',
  postXAmzTargetLightsail20161128CreateCloudFormationStackHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
