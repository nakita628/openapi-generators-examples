import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListEndpointsRequestSchema } from '../components'

export const xAmzTargetAwsEventsListEndpointsHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.ListEndpoints',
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
      'x-amz-target': "'AWSEvents.ListEndpoints'",
    }),
  ),
  sValidator('json', ListEndpointsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
