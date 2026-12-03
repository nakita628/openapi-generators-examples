import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceDescribeConnectClientAddInsHandler } from '../routes'

export const xAmzTargetWorkspacesServiceDescribeConnectClientAddInsHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DescribeConnectClientAddIns',
  postXAmzTargetWorkspacesServiceDescribeConnectClientAddInsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
