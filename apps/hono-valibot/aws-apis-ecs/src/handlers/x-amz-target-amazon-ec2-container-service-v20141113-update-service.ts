import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UpdateServiceRequestSchema } from '../components'

export const xAmzTargetAmazonEc2ContainerServiceV20141113UpdateServiceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.UpdateService',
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
      'x-amz-target': v.literal('AmazonEC2ContainerServiceV20141113.UpdateService'),
    }),
  ),
  sValidator('json', UpdateServiceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
