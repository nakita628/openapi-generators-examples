import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623DeleteVPCEConfigurationHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623DeleteVpceConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.DeleteVPCEConfiguration',
  postXAmzTargetDeviceFarm20150623DeleteVPCEConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
