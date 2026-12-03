import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreatePartnerEventSourceRequestSchema } from '../components'

export const xAmzTargetAwsEventsCreatePartnerEventSourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.CreatePartnerEventSource',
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
      'x-amz-target': "'AWSEvents.CreatePartnerEventSource'",
    }),
  ),
  sValidator('json', CreatePartnerEventSourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
