import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ListStreamsInputSchema } from '../components'

export const xAmzTargetKinesis20131202ListStreamsHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.ListStreams',
  sValidator('query', v.partial(v.object({ Limit: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('Kinesis_20131202.ListStreams'),
    }),
  ),
  sValidator('json', ListStreamsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
