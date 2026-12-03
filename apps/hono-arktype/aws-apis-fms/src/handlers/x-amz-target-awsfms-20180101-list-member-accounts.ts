import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListMemberAccountsRequestSchema } from '../components'

export const xAmzTargetAwsfms20180101ListMemberAccountsHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.ListMemberAccounts',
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
      'x-amz-target': "'AWSFMS_20180101.ListMemberAccounts'",
    }),
  ),
  sValidator('json', ListMemberAccountsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
