import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceCreateTagsHandler } from '../routes'

export const xAmzTargetWorkspacesServiceCreateTagsHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.CreateTags',
  postXAmzTargetWorkspacesServiceCreateTagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
