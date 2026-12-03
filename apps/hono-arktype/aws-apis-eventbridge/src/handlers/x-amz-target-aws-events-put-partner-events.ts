import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PutPartnerEventsRequestSchema } from '../components'

export const xAmzTargetAwsEventsPutPartnerEventsHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.PutPartnerEvents',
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
      'x-amz-target': "'AWSEvents.PutPartnerEvents'",
    }),
  ),
  sValidator('json', PutPartnerEventsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
