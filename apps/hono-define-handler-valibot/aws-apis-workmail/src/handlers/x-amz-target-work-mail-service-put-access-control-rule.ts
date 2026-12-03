import { Hono } from 'hono'
import { postXAmzTargetWorkMailServicePutAccessControlRuleHandler } from '../routes'

export const xAmzTargetWorkMailServicePutAccessControlRuleHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.PutAccessControlRule',
  postXAmzTargetWorkMailServicePutAccessControlRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
