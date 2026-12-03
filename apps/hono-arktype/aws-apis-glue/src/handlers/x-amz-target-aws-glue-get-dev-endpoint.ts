import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetDevEndpointRequestSchema } from '../components'

export const xAmzTargetAwsGlueGetDevEndpointHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetDevEndpoint',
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
      'x-amz-target': "'AWSGlue.GetDevEndpoint'",
    }),
  ),
  sValidator('json', GetDevEndpointRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
