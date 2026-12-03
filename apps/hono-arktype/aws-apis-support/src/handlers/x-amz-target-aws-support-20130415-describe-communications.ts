import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeCommunicationsRequestSchema } from '../components'

export const xAmzTargetAwsSupport20130415DescribeCommunicationsHandler = new Hono().post(
  '/#X-Amz-Target=AWSSupport_20130415.DescribeCommunications',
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
      'x-amz-target': "'AWSSupport_20130415.DescribeCommunications'",
    }),
  ),
  sValidator('json', DescribeCommunicationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
