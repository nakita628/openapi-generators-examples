import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceModifyWorkspacePropertiesHandler } from '../routes'

export const xAmzTargetWorkspacesServiceModifyWorkspacePropertiesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.ModifyWorkspaceProperties',
  postXAmzTargetWorkspacesServiceModifyWorkspacePropertiesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
