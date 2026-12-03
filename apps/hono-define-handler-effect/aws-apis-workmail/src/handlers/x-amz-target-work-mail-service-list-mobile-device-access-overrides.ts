import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceListMobileDeviceAccessOverridesHandler } from '../routes'

export const xAmzTargetWorkMailServiceListMobileDeviceAccessOverridesHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.ListMobileDeviceAccessOverrides',
  postXAmzTargetWorkMailServiceListMobileDeviceAccessOverridesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
