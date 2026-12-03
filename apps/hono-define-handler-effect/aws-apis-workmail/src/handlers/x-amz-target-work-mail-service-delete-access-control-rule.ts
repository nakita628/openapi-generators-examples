import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceDeleteAccessControlRuleHandler } from '../routes'

export const xAmzTargetWorkMailServiceDeleteAccessControlRuleHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DeleteAccessControlRule',
  postXAmzTargetWorkMailServiceDeleteAccessControlRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
