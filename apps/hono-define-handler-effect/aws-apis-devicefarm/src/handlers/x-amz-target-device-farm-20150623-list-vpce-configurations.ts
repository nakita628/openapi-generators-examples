import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623ListVPCEConfigurationsHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623ListVpceConfigurationsHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListVPCEConfigurations',
  postXAmzTargetDeviceFarm20150623ListVPCEConfigurationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
