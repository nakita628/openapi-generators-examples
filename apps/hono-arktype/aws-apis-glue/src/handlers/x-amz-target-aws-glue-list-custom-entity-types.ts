import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListCustomEntityTypesRequestSchema } from '../components'

export const xAmzTargetAwsGlueListCustomEntityTypesHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.ListCustomEntityTypes',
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
      'x-amz-target': "'AWSGlue.ListCustomEntityTypes'",
    }),
  ),
  sValidator('json', ListCustomEntityTypesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
