import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DeregisterStreamConsumerInputSchema } from '../components'

export const xAmzTargetKinesis20131202DeregisterStreamConsumerHandler = new Hono().post(
  '/#X-Amz-Target=Kinesis_20131202.DeregisterStreamConsumer',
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
      'x-amz-target': z.literal('Kinesis_20131202.DeregisterStreamConsumer'),
    }),
  ),
  sValidator('json', DeregisterStreamConsumerInputSchema),
  (c) => { throw new Error('Not implemented') },
)
