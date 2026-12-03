import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceUpdateImpersonationRoleHandler } from '../routes'

export const xAmzTargetWorkMailServiceUpdateImpersonationRoleHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.UpdateImpersonationRole',
  postXAmzTargetWorkMailServiceUpdateImpersonationRoleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
