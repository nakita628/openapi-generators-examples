import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateEndpointRequestSchema } from '../components'

export const xAmzTargetAwsEventsCreateEndpointHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.CreateEndpoint',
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
      'x-amz-target': "'AWSEvents.CreateEndpoint'",
    }),
  ),
  sValidator('json', CreateEndpointRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
