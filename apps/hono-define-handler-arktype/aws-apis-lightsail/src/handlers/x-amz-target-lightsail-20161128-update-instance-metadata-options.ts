import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128UpdateInstanceMetadataOptionsHandler } from '../routes'

export const xAmzTargetLightsail20161128UpdateInstanceMetadataOptionsHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.UpdateInstanceMetadataOptions',
  postXAmzTargetLightsail20161128UpdateInstanceMetadataOptionsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
