import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceDeleteMobileDeviceAccessOverrideHandler } from '../routes'

export const xAmzTargetWorkMailServiceDeleteMobileDeviceAccessOverrideHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessOverride',
  postXAmzTargetWorkMailServiceDeleteMobileDeviceAccessOverrideHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
