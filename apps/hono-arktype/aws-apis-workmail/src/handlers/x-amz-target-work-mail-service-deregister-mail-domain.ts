import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeregisterMailDomainRequestSchema } from '../components'

export const xAmzTargetWorkMailServiceDeregisterMailDomainHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DeregisterMailDomain',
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
      'x-amz-target': "'WorkMailService.DeregisterMailDomain'",
    }),
  ),
  sValidator('json', DeregisterMailDomainRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
