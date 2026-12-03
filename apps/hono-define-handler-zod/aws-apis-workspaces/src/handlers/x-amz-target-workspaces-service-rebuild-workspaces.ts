import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceRebuildWorkspacesHandler } from '../routes'

export const xAmzTargetWorkspacesServiceRebuildWorkspacesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.RebuildWorkspaces',
  postXAmzTargetWorkspacesServiceRebuildWorkspacesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
