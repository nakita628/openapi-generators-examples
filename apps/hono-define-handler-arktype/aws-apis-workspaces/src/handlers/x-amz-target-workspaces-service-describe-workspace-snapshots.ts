import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceDescribeWorkspaceSnapshotsHandler } from '../routes'

export const xAmzTargetWorkspacesServiceDescribeWorkspaceSnapshotsHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DescribeWorkspaceSnapshots',
  postXAmzTargetWorkspacesServiceDescribeWorkspaceSnapshotsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
