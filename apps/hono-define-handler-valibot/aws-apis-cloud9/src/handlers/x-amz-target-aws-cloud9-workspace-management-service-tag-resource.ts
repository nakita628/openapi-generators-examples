import { Hono } from 'hono'
import { postXAmzTargetAWSCloud9WorkspaceManagementServiceTagResourceHandler } from '../routes'

export const xAmzTargetAwsCloud9WorkspaceManagementServiceTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.TagResource',
  postXAmzTargetAWSCloud9WorkspaceManagementServiceTagResourceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
