import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateDefaultMailDomainRequestSchema } from '../components'

export const xAmzTargetWorkMailServiceUpdateDefaultMailDomainHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.UpdateDefaultMailDomain',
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
      'x-amz-target': "'WorkMailService.UpdateDefaultMailDomain'",
    }),
  ),
  sValidator('json', UpdateDefaultMailDomainRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
