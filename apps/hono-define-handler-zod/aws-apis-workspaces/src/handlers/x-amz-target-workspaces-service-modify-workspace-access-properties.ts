import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceModifyWorkspaceAccessPropertiesHandler } from '../routes'

export const xAmzTargetWorkspacesServiceModifyWorkspaceAccessPropertiesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.ModifyWorkspaceAccessProperties',
  postXAmzTargetWorkspacesServiceModifyWorkspaceAccessPropertiesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
