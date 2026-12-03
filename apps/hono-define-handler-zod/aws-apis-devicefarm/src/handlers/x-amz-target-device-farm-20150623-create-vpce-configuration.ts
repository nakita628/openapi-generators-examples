import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623CreateVPCEConfigurationHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623CreateVpceConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.CreateVPCEConfiguration',
  postXAmzTargetDeviceFarm20150623CreateVPCEConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
