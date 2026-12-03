import { Hono } from 'hono'
import { postXAmzTargetAWSCloud9WorkspaceManagementServiceListEnvironmentsHandler } from '../routes'

export const xAmzTargetAwsCloud9WorkspaceManagementServiceListEnvironmentsHandler = new Hono().post(
  '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListEnvironments',
  postXAmzTargetAWSCloud9WorkspaceManagementServiceListEnvironmentsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
