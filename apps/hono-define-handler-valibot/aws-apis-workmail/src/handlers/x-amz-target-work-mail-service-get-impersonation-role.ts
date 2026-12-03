import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceGetImpersonationRoleHandler } from '../routes'

export const xAmzTargetWorkMailServiceGetImpersonationRoleHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.GetImpersonationRole',
  postXAmzTargetWorkMailServiceGetImpersonationRoleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
