import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceDeleteMobileDeviceAccessRuleHandler } from '../routes'

export const xAmzTargetWorkMailServiceDeleteMobileDeviceAccessRuleHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessRule',
  postXAmzTargetWorkMailServiceDeleteMobileDeviceAccessRuleHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
