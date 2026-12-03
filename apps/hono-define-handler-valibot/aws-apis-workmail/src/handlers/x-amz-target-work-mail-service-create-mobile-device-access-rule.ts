import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceCreateMobileDeviceAccessRuleHandler } from '../routes'

export const xAmzTargetWorkMailServiceCreateMobileDeviceAccessRuleHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.CreateMobileDeviceAccessRule',
  postXAmzTargetWorkMailServiceCreateMobileDeviceAccessRuleHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
