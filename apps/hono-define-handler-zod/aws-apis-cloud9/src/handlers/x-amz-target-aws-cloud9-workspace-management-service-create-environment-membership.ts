import { Hono } from 'hono'
import { postXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentMembershipHandler } from '../routes'

export const xAmzTargetAwsCloud9WorkspaceManagementServiceCreateEnvironmentMembershipHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentMembership',
    postXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentMembershipHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
