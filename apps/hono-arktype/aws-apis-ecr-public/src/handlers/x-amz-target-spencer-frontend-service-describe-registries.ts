import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeRegistriesRequestSchema } from '../components'

export const xAmzTargetSpencerFrontendServiceDescribeRegistriesHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.DescribeRegistries',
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
      'x-amz-target': "'SpencerFrontendService.DescribeRegistries'",
    }),
  ),
  sValidator('json', DescribeRegistriesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
