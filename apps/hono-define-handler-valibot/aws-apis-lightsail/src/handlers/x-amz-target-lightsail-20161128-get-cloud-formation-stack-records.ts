import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetCloudFormationStackRecordsHandler } from '../routes'

export const xAmzTargetLightsail20161128GetCloudFormationStackRecordsHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetCloudFormationStackRecords',
  postXAmzTargetLightsail20161128GetCloudFormationStackRecordsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
