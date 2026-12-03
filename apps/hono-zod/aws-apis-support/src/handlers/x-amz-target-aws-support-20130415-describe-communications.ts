import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DescribeCommunicationsRequestSchema } from '../components'

export const xAmzTargetAwsSupport20130415DescribeCommunicationsHandler = new Hono().post(
  '/#X-Amz-Target=AWSSupport_20130415.DescribeCommunications',
  sValidator(
    'query',
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  ),
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSSupport_20130415.DescribeCommunications'),
    }),
  ),
  sValidator('json', DescribeCommunicationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
