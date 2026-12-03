import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteApiDestinationRequestSchema } from '../components'

export const xAmzTargetAwsEventsDeleteApiDestinationHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DeleteApiDestination',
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
      'x-amz-target': "'AWSEvents.DeleteApiDestination'",
    }),
  ),
  sValidator('json', DeleteApiDestinationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
