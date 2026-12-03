import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128IsVpcPeeredHandler } from '../routes'

export const xAmzTargetLightsail20161128IsVpcPeeredHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.IsVpcPeered',
  postXAmzTargetLightsail20161128IsVpcPeeredHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
