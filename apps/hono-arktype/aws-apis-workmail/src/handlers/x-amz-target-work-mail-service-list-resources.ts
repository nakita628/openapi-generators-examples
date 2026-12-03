import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListResourcesRequestSchema } from '../components'

export const xAmzTargetWorkMailServiceListResourcesHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.ListResources',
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
      'x-amz-target': "'WorkMailService.ListResources'",
    }),
  ),
  sValidator('json', ListResourcesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
