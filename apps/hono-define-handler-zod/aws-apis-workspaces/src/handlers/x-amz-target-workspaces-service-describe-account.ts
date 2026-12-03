import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceDescribeAccountHandler } from '../routes'

export const xAmzTargetWorkspacesServiceDescribeAccountHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DescribeAccount',
  postXAmzTargetWorkspacesServiceDescribeAccountHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
