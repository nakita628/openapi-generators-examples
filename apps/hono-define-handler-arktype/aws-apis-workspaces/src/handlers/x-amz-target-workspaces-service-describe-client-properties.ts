import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceDescribeClientPropertiesHandler } from '../routes'

export const xAmzTargetWorkspacesServiceDescribeClientPropertiesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DescribeClientProperties',
  postXAmzTargetWorkspacesServiceDescribeClientPropertiesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
