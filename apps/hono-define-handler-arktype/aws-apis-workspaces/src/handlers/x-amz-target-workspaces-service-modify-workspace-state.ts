import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceModifyWorkspaceStateHandler } from '../routes'

export const xAmzTargetWorkspacesServiceModifyWorkspaceStateHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.ModifyWorkspaceState',
  postXAmzTargetWorkspacesServiceModifyWorkspaceStateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
