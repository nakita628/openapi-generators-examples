import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteClientBrandingRequestSchema } from '../components'

export const xAmzTargetWorkspacesServiceDeleteClientBrandingHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DeleteClientBranding',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'WorkspacesService.DeleteClientBranding'",
    }),
  ),
  sValidator('json', DeleteClientBrandingRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
