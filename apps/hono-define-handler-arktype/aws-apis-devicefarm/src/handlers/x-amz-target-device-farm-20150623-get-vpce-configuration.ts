import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623GetVPCEConfigurationHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623GetVpceConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.GetVPCEConfiguration',
  postXAmzTargetDeviceFarm20150623GetVPCEConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
