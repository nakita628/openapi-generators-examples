import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceRevokeIpRulesHandler } from '../routes'

export const xAmzTargetWorkspacesServiceRevokeIpRulesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.RevokeIpRules',
  postXAmzTargetWorkspacesServiceRevokeIpRulesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
