import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ListTagsForDeliveryStreamInputSchema } from '../components'

export const xAmzTargetFirehose20150804ListTagsForDeliveryStreamHandler = new Hono().post(
  '/#X-Amz-Target=Firehose_20150804.ListTagsForDeliveryStream',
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
      'x-amz-target': v.literal('Firehose_20150804.ListTagsForDeliveryStream'),
    }),
  ),
  sValidator('json', ListTagsForDeliveryStreamInputSchema),
  (c) => { throw new Error('Not implemented') },
)
