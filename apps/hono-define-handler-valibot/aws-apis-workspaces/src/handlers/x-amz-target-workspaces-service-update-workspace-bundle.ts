import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceUpdateWorkspaceBundleHandler } from '../routes'

export const xAmzTargetWorkspacesServiceUpdateWorkspaceBundleHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.UpdateWorkspaceBundle',
  postXAmzTargetWorkspacesServiceUpdateWorkspaceBundleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
