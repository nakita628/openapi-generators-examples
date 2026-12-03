import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ActivateEventSourceRequestSchema } from '../components'

export const xAmzTargetAwsEventsActivateEventSourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.ActivateEventSource',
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
      'x-amz-target': "'AWSEvents.ActivateEventSource'",
    }),
  ),
  sValidator('json', ActivateEventSourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
