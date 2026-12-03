import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListTagsForDeliveryStreamInputSchema } from '../components'

export const xAmzTargetFirehose20150804ListTagsForDeliveryStreamHandler = new Hono().post(
  '/#X-Amz-Target=Firehose_20150804.ListTagsForDeliveryStream',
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
      'x-amz-target': "'Firehose_20150804.ListTagsForDeliveryStream'",
    }),
  ),
  sValidator('json', ListTagsForDeliveryStreamInputSchema),
  (c) => { throw new Error('Not implemented') },
)
