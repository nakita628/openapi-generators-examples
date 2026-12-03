import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeImageTagsRequestSchema } from '../components'

export const xAmzTargetSpencerFrontendServiceDescribeImageTagsHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.DescribeImageTags',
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
      'x-amz-target': "'SpencerFrontendService.DescribeImageTags'",
    }),
  ),
  sValidator('json', DescribeImageTagsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
