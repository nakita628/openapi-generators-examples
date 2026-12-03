import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AssociateIpGroupsRequestSchema } from '../components'

export const xAmzTargetWorkspacesServiceAssociateIpGroupsHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.AssociateIpGroups',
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
      'x-amz-target': "'WorkspacesService.AssociateIpGroups'",
    }),
  ),
  sValidator('json', AssociateIpGroupsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
