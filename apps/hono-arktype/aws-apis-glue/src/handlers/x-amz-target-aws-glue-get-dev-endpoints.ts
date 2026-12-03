import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetDevEndpointsRequestSchema } from '../components'

export const xAmzTargetAwsGlueGetDevEndpointsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetDevEndpoints',
  sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'AWSGlue.GetDevEndpoints'",
    }),
  ),
  sValidator('json', GetDevEndpointsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
