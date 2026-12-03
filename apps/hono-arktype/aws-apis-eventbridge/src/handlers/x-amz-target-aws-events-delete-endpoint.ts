import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteEndpointRequestSchema } from '../components'

export const xAmzTargetAwsEventsDeleteEndpointHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DeleteEndpoint',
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
      'x-amz-target': "'AWSEvents.DeleteEndpoint'",
    }),
  ),
  sValidator('json', DeleteEndpointRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
