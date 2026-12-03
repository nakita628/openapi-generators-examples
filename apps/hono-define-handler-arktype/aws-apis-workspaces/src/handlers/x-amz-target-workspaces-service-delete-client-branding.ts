import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceDeleteClientBrandingHandler } from '../routes'

export const xAmzTargetWorkspacesServiceDeleteClientBrandingHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DeleteClientBranding',
  postXAmzTargetWorkspacesServiceDeleteClientBrandingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
