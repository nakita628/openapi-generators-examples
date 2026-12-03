import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartEngagementRequestSchema } from '../components'

export const xAmzTargetSsmContactsStartEngagementHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.StartEngagement',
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
      'x-amz-target': "'SSMContacts.StartEngagement'",
    }),
  ),
  sValidator('json', StartEngagementRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
