import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListAvailableManagementCidrRangesRequestSchema } from '../components'

export const xAmzTargetWorkspacesServiceListAvailableManagementCidrRangesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.ListAvailableManagementCidrRanges',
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
      'x-amz-target': "'WorkspacesService.ListAvailableManagementCidrRanges'",
    }),
  ),
  sValidator('json', ListAvailableManagementCidrRangesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
