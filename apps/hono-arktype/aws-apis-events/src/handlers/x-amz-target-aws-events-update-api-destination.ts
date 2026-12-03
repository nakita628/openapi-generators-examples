import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateApiDestinationRequestSchema } from '../components'

export const xAmzTargetAwsEventsUpdateApiDestinationHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.UpdateApiDestination',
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
      'x-amz-target': "'AWSEvents.UpdateApiDestination'",
    }),
  ),
  sValidator('json', UpdateApiDestinationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
