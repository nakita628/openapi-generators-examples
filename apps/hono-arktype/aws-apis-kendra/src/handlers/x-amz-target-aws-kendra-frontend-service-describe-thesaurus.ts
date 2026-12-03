import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeThesaurusRequestSchema } from '../components'

export const xAmzTargetAwsKendraFrontendServiceDescribeThesaurusHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.DescribeThesaurus',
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
      'x-amz-target': "'AWSKendraFrontendService.DescribeThesaurus'",
    }),
  ),
  sValidator('json', DescribeThesaurusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
