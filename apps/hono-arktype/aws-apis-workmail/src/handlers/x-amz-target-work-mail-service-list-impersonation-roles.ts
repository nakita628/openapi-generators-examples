import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListImpersonationRolesRequestSchema } from '../components'

export const xAmzTargetWorkMailServiceListImpersonationRolesHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.ListImpersonationRoles',
  sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'WorkMailService.ListImpersonationRoles'",
    }),
  ),
  sValidator('json', ListImpersonationRolesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
