import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceListMobileDeviceAccessRulesHandler } from '../routes'

export const xAmzTargetWorkMailServiceListMobileDeviceAccessRulesHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.ListMobileDeviceAccessRules',
  postXAmzTargetWorkMailServiceListMobileDeviceAccessRulesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
