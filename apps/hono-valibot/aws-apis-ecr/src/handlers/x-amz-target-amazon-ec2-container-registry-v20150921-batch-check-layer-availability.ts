import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { BatchCheckLayerAvailabilityRequestSchema } from '../components'

export const xAmzTargetAmazonEc2ContainerRegistryV20150921BatchCheckLayerAvailabilityHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchCheckLayerAvailability',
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
        'x-amz-target': v.literal(
          'AmazonEC2ContainerRegistry_V20150921.BatchCheckLayerAvailability',
        ),
      }),
    ),
    sValidator('json', BatchCheckLayerAvailabilityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
