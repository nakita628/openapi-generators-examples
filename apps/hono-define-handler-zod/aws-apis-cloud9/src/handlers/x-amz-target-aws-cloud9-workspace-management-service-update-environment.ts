import { Hono } from 'hono'
import { postXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentHandler } from '../routes'

export const xAmzTargetAwsCloud9WorkspaceManagementServiceUpdateEnvironmentHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironment',
    postXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
