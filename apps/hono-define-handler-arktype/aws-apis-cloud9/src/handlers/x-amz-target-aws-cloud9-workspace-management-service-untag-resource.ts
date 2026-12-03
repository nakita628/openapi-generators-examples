import { Hono } from 'hono'
import { postXAmzTargetAWSCloud9WorkspaceManagementServiceUntagResourceHandler } from '../routes'

export const xAmzTargetAwsCloud9WorkspaceManagementServiceUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.UntagResource',
  postXAmzTargetAWSCloud9WorkspaceManagementServiceUntagResourceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
