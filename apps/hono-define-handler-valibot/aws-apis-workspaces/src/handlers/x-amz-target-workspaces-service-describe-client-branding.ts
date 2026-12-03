import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceDescribeClientBrandingHandler } from '../routes'

export const xAmzTargetWorkspacesServiceDescribeClientBrandingHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DescribeClientBranding',
  postXAmzTargetWorkspacesServiceDescribeClientBrandingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
