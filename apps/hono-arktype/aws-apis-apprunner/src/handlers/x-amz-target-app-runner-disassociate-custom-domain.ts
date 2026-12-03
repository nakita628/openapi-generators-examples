import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DisassociateCustomDomainRequestSchema } from '../components'

export const xAmzTargetAppRunnerDisassociateCustomDomainHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.DisassociateCustomDomain',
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
      'x-amz-target': "'AppRunner.DisassociateCustomDomain'",
    }),
  ),
  sValidator('json', DisassociateCustomDomainRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
