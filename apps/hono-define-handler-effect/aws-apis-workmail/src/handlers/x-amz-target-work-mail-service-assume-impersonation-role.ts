import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceAssumeImpersonationRoleHandler } from '../routes'

export const xAmzTargetWorkMailServiceAssumeImpersonationRoleHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.AssumeImpersonationRole',
  postXAmzTargetWorkMailServiceAssumeImpersonationRoleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
