import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeFeaturedResultsSetRequestSchema } from '../components'

export const xAmzTargetAwsKendraFrontendServiceDescribeFeaturedResultsSetHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.DescribeFeaturedResultsSet',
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
      'x-amz-target': "'AWSKendraFrontendService.DescribeFeaturedResultsSet'",
    }),
  ),
  sValidator('json', DescribeFeaturedResultsSetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
