import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceModifyWorkspaceCreationPropertiesHandler } from '../routes'

export const xAmzTargetWorkspacesServiceModifyWorkspaceCreationPropertiesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.ModifyWorkspaceCreationProperties',
  postXAmzTargetWorkspacesServiceModifyWorkspaceCreationPropertiesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
