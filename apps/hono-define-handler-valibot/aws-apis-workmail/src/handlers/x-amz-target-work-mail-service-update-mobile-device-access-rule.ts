import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceUpdateMobileDeviceAccessRuleHandler } from '../routes'

export const xAmzTargetWorkMailServiceUpdateMobileDeviceAccessRuleHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.UpdateMobileDeviceAccessRule',
  postXAmzTargetWorkMailServiceUpdateMobileDeviceAccessRuleHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
