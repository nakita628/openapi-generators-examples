import { Hono } from 'hono'
import { postXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentMembershipHandler } from '../routes'

export const xAmzTargetAwsCloud9WorkspaceManagementServiceUpdateEnvironmentMembershipHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.UpdateEnvironmentMembership',
    postXAmzTargetAWSCloud9WorkspaceManagementServiceUpdateEnvironmentMembershipHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
