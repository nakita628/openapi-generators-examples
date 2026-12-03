import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DiscoverPollEndpointRequestSchema } from '../components'

export const xAmzTargetAmazonEc2ContainerServiceV20141113DiscoverPollEndpointHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DiscoverPollEndpoint',
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('AmazonEC2ContainerServiceV20141113.DiscoverPollEndpoint'),
      }),
    ),
    sValidator('json', DiscoverPollEndpointRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
