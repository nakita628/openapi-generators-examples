import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListEventBusesRequestSchema } from '../components'

export const xAmzTargetAwsEventsListEventBusesHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.ListEventBuses',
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
      'x-amz-target': "'AWSEvents.ListEventBuses'",
    }),
  ),
  sValidator('json', ListEventBusesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
