import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceRestoreWorkspaceHandler } from '../routes'

export const xAmzTargetWorkspacesServiceRestoreWorkspaceHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.RestoreWorkspace',
  postXAmzTargetWorkspacesServiceRestoreWorkspaceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
