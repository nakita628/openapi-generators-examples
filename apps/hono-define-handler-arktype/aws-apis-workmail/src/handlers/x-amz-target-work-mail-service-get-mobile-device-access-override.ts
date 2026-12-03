import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceGetMobileDeviceAccessOverrideHandler } from '../routes'

export const xAmzTargetWorkMailServiceGetMobileDeviceAccessOverrideHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.GetMobileDeviceAccessOverride',
  postXAmzTargetWorkMailServiceGetMobileDeviceAccessOverrideHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
