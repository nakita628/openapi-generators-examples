import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceDeleteWorkspaceBundleHandler } from '../routes'

export const xAmzTargetWorkspacesServiceDeleteWorkspaceBundleHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DeleteWorkspaceBundle',
  postXAmzTargetWorkspacesServiceDeleteWorkspaceBundleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
