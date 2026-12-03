import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceDeleteImpersonationRoleHandler } from '../routes'

export const xAmzTargetWorkMailServiceDeleteImpersonationRoleHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DeleteImpersonationRole',
  postXAmzTargetWorkMailServiceDeleteImpersonationRoleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
