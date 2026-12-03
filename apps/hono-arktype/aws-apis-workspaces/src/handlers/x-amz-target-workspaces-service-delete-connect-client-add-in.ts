import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteConnectClientAddInRequestSchema } from '../components'

export const xAmzTargetWorkspacesServiceDeleteConnectClientAddInHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.DeleteConnectClientAddIn',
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
      'x-amz-target': "'WorkspacesService.DeleteConnectClientAddIn'",
    }),
  ),
  sValidator('json', DeleteConnectClientAddInRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
