import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceAssociateIpGroupsHandler } from '../routes'

export const xAmzTargetWorkspacesServiceAssociateIpGroupsHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.AssociateIpGroups',
  postXAmzTargetWorkspacesServiceAssociateIpGroupsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
