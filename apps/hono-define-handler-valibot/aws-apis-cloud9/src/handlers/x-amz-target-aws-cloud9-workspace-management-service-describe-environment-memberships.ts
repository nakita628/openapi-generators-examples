import { Hono } from 'hono'
import { postXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentMembershipsHandler } from '../routes'

export const xAmzTargetAwsCloud9WorkspaceManagementServiceDescribeEnvironmentMembershipsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.DescribeEnvironmentMemberships',
    postXAmzTargetAWSCloud9WorkspaceManagementServiceDescribeEnvironmentMembershipsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
