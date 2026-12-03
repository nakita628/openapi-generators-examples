import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteOrganizationRequestSchema } from '../components'

export const xAmzTargetWorkMailServiceDeleteOrganizationHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DeleteOrganization',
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
      'x-amz-target': "'WorkMailService.DeleteOrganization'",
    }),
  ),
  sValidator('json', DeleteOrganizationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
