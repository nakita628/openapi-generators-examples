import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceCreateWorkspaceBundleHandler } from '../routes'

export const xAmzTargetWorkspacesServiceCreateWorkspaceBundleHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.CreateWorkspaceBundle',
  postXAmzTargetWorkspacesServiceCreateWorkspaceBundleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
