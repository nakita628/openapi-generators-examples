import { Hono } from 'hono'
import { postXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentEC2Handler } from '../routes'

export const xAmzTargetAwsCloud9WorkspaceManagementServiceCreateEnvironmentEc2Handler =
  new Hono().post(
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2',
    postXAmzTargetAWSCloud9WorkspaceManagementServiceCreateEnvironmentEC2Handler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
