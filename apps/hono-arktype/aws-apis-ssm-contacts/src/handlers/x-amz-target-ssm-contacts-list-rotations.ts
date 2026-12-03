import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListRotationsRequestSchema } from '../components'

export const xAmzTargetSsmContactsListRotationsHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.ListRotations',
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
      'x-amz-target': "'SSMContacts.ListRotations'",
    }),
  ),
  sValidator('json', ListRotationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
