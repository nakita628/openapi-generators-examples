import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateIpGroupRequestSchema } from '../components'

export const xAmzTargetWorkspacesServiceCreateIpGroupHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.CreateIpGroup',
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
      'x-amz-target': "'WorkspacesService.CreateIpGroup'",
    }),
  ),
  sValidator('json', CreateIpGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
