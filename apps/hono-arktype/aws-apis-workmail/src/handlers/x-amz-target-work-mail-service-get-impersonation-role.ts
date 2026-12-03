import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetImpersonationRoleRequestSchema } from '../components'

export const xAmzTargetWorkMailServiceGetImpersonationRoleHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.GetImpersonationRole',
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
      'x-amz-target': "'WorkMailService.GetImpersonationRole'",
    }),
  ),
  sValidator('json', GetImpersonationRoleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
