import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListHandshakesForAccountRequestSchema } from '../components'

export const xAmzTargetAwsOrganizationsV20161128ListHandshakesForAccountHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForAccount',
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
      'x-amz-target': "'AWSOrganizationsV20161128.ListHandshakesForAccount'",
    }),
  ),
  sValidator('json', ListHandshakesForAccountRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
