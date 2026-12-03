import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PutEventsRequestSchema } from '../components'

export const xAmzTargetAwsEventsPutEventsHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.PutEvents',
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
      'x-amz-target': "'AWSEvents.PutEvents'",
    }),
  ),
  sValidator('json', PutEventsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
