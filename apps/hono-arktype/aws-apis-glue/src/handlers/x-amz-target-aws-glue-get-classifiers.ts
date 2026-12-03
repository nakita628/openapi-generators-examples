import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetClassifiersRequestSchema } from '../components'

export const xAmzTargetAwsGlueGetClassifiersHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetClassifiers',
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
      'x-amz-target': "'AWSGlue.GetClassifiers'",
    }),
  ),
  sValidator('json', GetClassifiersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
