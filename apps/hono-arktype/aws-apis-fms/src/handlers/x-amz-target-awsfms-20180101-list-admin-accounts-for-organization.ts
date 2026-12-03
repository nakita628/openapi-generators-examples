import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListAdminAccountsForOrganizationRequestSchema } from '../components'

export const xAmzTargetAwsfms20180101ListAdminAccountsForOrganizationHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.ListAdminAccountsForOrganization',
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
      'x-amz-target': "'AWSFMS_20180101.ListAdminAccountsForOrganization'",
    }),
  ),
  sValidator('json', ListAdminAccountsForOrganizationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
