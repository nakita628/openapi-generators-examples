import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceCreateImpersonationRoleHandler } from '../routes'

export const xAmzTargetWorkMailServiceCreateImpersonationRoleHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.CreateImpersonationRole',
  postXAmzTargetWorkMailServiceCreateImpersonationRoleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
