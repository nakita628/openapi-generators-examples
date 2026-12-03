import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceUpdateRulesOfIpGroupHandler } from '../routes'

export const xAmzTargetWorkspacesServiceUpdateRulesOfIpGroupHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.UpdateRulesOfIpGroup',
  postXAmzTargetWorkspacesServiceUpdateRulesOfIpGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
