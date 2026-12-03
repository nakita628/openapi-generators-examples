import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceDescribeWorkspaceBundlesHandler } from '../routes'

export const xAmzTargetWorkspacesServiceDescribeWorkspaceBundlesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DescribeWorkspaceBundles',
  postXAmzTargetWorkspacesServiceDescribeWorkspaceBundlesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
