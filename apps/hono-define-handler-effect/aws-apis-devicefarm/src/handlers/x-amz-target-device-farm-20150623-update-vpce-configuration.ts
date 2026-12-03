import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623UpdateVPCEConfigurationHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623UpdateVpceConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.UpdateVPCEConfiguration',
  postXAmzTargetDeviceFarm20150623UpdateVPCEConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
