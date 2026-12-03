import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateApiDestinationRequestSchema } from '../components'

export const xAmzTargetAwsEventsCreateApiDestinationHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.CreateApiDestination',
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
      'x-amz-target': "'AWSEvents.CreateApiDestination'",
    }),
  ),
  sValidator('json', CreateApiDestinationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
