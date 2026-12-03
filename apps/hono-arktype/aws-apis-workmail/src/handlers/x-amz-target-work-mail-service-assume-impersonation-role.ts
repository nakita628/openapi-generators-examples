import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AssumeImpersonationRoleRequestSchema } from '../components'

export const xAmzTargetWorkMailServiceAssumeImpersonationRoleHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.AssumeImpersonationRole',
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
      'x-amz-target': "'WorkMailService.AssumeImpersonationRole'",
    }),
  ),
  sValidator('json', AssumeImpersonationRoleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
