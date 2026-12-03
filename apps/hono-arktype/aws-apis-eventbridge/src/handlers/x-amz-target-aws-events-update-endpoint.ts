import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateEndpointRequestSchema } from '../components'

export const xAmzTargetAwsEventsUpdateEndpointHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.UpdateEndpoint',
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
      'x-amz-target': "'AWSEvents.UpdateEndpoint'",
    }),
  ),
  sValidator('json', UpdateEndpointRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
