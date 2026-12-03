import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListDevEndpointsRequestSchema } from '../components'

export const xAmzTargetAwsGlueListDevEndpointsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.ListDevEndpoints',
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
      'x-amz-target': "'AWSGlue.ListDevEndpoints'",
    }),
  ),
  sValidator('json', ListDevEndpointsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
