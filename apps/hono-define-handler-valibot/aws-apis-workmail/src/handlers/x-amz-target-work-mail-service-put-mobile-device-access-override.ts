import { Hono } from 'hono'
import { postXAmzTargetWorkMailServicePutMobileDeviceAccessOverrideHandler } from '../routes'

export const xAmzTargetWorkMailServicePutMobileDeviceAccessOverrideHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.PutMobileDeviceAccessOverride',
  postXAmzTargetWorkMailServicePutMobileDeviceAccessOverrideHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
