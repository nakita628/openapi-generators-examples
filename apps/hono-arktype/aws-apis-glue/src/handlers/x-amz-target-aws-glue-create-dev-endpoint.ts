import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateDevEndpointRequestSchema } from '../components'

export const xAmzTargetAwsGlueCreateDevEndpointHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CreateDevEndpoint',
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
      'x-amz-target': "'AWSGlue.CreateDevEndpoint'",
    }),
  ),
  sValidator('json', CreateDevEndpointRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
