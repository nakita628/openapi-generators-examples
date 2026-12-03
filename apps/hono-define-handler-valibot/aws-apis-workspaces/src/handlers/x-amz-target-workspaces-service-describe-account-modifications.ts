import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceDescribeAccountModificationsHandler } from '../routes'

export const xAmzTargetWorkspacesServiceDescribeAccountModificationsHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DescribeAccountModifications',
  postXAmzTargetWorkspacesServiceDescribeAccountModificationsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
