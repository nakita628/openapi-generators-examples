import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeactivateEventSourceRequestSchema } from '../components'

export const xAmzTargetAwsEventsDeactivateEventSourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DeactivateEventSource',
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
      'x-amz-target': "'AWSEvents.DeactivateEventSource'",
    }),
  ),
  sValidator('json', DeactivateEventSourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
