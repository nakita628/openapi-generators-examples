import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceModifyCertificateBasedAuthPropertiesHandler } from '../routes'

export const xAmzTargetWorkspacesServiceModifyCertificateBasedAuthPropertiesHandler =
  new Hono().post(
    '/#X-Amz-Target=WorkspacesService.ModifyCertificateBasedAuthProperties',
    postXAmzTargetWorkspacesServiceModifyCertificateBasedAuthPropertiesHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
