import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceUpdateWorkspaceImagePermissionHandler } from '../routes'

export const xAmzTargetWorkspacesServiceUpdateWorkspaceImagePermissionHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.UpdateWorkspaceImagePermission',
  postXAmzTargetWorkspacesServiceUpdateWorkspaceImagePermissionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
