import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceDeregisterWorkspaceDirectoryHandler } from '../routes'

export const xAmzTargetWorkspacesServiceDeregisterWorkspaceDirectoryHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DeregisterWorkspaceDirectory',
  postXAmzTargetWorkspacesServiceDeregisterWorkspaceDirectoryHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
