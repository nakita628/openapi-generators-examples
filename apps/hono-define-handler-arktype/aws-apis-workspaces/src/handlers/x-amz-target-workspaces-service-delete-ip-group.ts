import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceDeleteIpGroupHandler } from '../routes'

export const xAmzTargetWorkspacesServiceDeleteIpGroupHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DeleteIpGroup',
  postXAmzTargetWorkspacesServiceDeleteIpGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
