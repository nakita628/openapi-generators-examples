import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceRegisterWorkspaceDirectoryHandler } from '../routes'

export const xAmzTargetWorkspacesServiceRegisterWorkspaceDirectoryHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.RegisterWorkspaceDirectory',
  postXAmzTargetWorkspacesServiceRegisterWorkspaceDirectoryHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
