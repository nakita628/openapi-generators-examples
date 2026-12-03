import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceDisassociateIpGroupsHandler } from '../routes'

export const xAmzTargetWorkspacesServiceDisassociateIpGroupsHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DisassociateIpGroups',
  postXAmzTargetWorkspacesServiceDisassociateIpGroupsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
