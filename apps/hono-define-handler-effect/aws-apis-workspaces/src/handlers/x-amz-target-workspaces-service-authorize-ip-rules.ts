import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceAuthorizeIpRulesHandler } from '../routes'

export const xAmzTargetWorkspacesServiceAuthorizeIpRulesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.AuthorizeIpRules',
  postXAmzTargetWorkspacesServiceAuthorizeIpRulesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
