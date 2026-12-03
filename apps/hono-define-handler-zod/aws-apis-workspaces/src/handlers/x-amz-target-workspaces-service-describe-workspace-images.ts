import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceDescribeWorkspaceImagesHandler } from '../routes'

export const xAmzTargetWorkspacesServiceDescribeWorkspaceImagesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DescribeWorkspaceImages',
  postXAmzTargetWorkspacesServiceDescribeWorkspaceImagesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
