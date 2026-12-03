import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceListAccessControlRulesHandler } from '../routes'

export const xAmzTargetWorkMailServiceListAccessControlRulesHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.ListAccessControlRules',
  postXAmzTargetWorkMailServiceListAccessControlRulesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
