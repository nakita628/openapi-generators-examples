import { Hono } from 'hono'
import { postXAmzTargetAWSCloud9WorkspaceManagementServiceListTagsForResourceHandler } from '../routes'

export const xAmzTargetAwsCloud9WorkspaceManagementServiceListTagsForResourceHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListTagsForResource',
    postXAmzTargetAWSCloud9WorkspaceManagementServiceListTagsForResourceHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
