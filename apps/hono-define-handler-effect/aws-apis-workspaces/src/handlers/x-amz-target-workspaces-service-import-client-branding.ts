import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceImportClientBrandingHandler } from '../routes'

export const xAmzTargetWorkspacesServiceImportClientBrandingHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.ImportClientBranding',
  postXAmzTargetWorkspacesServiceImportClientBrandingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
