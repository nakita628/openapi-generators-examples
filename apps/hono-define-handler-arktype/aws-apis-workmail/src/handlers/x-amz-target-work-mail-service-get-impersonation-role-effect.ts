import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceGetImpersonationRoleEffectHandler } from '../routes'

export const xAmzTargetWorkMailServiceGetImpersonationRoleEffectHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.GetImpersonationRoleEffect',
  postXAmzTargetWorkMailServiceGetImpersonationRoleEffectHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
