import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceDeleteTagsHandler } from '../routes'

export const xAmzTargetWorkspacesServiceDeleteTagsHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DeleteTags',
  postXAmzTargetWorkspacesServiceDeleteTagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
