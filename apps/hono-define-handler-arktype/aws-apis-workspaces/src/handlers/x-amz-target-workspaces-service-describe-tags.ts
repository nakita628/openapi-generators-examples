import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceDescribeTagsHandler } from '../routes'

export const xAmzTargetWorkspacesServiceDescribeTagsHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DescribeTags',
  postXAmzTargetWorkspacesServiceDescribeTagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
