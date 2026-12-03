import { Hono } from 'hono'
import { postXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentHandler } from '../routes'

export const xAmzTargetAwsCloud9WorkspaceManagementServiceDeleteEnvironmentHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironment',
    postXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
