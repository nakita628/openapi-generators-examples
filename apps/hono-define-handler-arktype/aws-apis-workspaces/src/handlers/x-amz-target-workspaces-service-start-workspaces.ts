import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceStartWorkspacesHandler } from '../routes'

export const xAmzTargetWorkspacesServiceStartWorkspacesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.StartWorkspaces',
  postXAmzTargetWorkspacesServiceStartWorkspacesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
