import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceCreateIpGroupHandler } from '../routes'

export const xAmzTargetWorkspacesServiceCreateIpGroupHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.CreateIpGroup',
  postXAmzTargetWorkspacesServiceCreateIpGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
