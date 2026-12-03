import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceListImpersonationRolesHandler } from '../routes'

export const xAmzTargetWorkMailServiceListImpersonationRolesHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.ListImpersonationRoles',
  postXAmzTargetWorkMailServiceListImpersonationRolesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
