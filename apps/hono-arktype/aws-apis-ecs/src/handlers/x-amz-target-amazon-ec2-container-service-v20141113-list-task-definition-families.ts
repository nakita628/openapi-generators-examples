import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListTaskDefinitionFamiliesRequestSchema } from '../components'

export const xAmzTargetAmazonEc2ContainerServiceV20141113ListTaskDefinitionFamiliesHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListTaskDefinitionFamilies',
    sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
        'x-amz-target': "'AmazonEC2ContainerServiceV20141113.ListTaskDefinitionFamilies'",
      }),
    ),
    sValidator('json', ListTaskDefinitionFamiliesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
