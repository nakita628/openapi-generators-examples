import { Hono } from 'hono'
import { postXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentMembershipHandler } from '../routes'

export const xAmzTargetAwsCloud9WorkspaceManagementServiceDeleteEnvironmentMembershipHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DeleteEnvironmentMembership',
    postXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentMembershipHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
