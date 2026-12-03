import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AssociateCustomDomainRequestSchema } from '../components'

export const xAmzTargetAppRunnerAssociateCustomDomainHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.AssociateCustomDomain',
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
      'x-amz-target': "'AppRunner.AssociateCustomDomain'",
    }),
  ),
  sValidator('json', AssociateCustomDomainRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
