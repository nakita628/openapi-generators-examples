import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StopDeliveryStreamEncryptionInputSchema } from '../components'

export const xAmzTargetFirehose20150804StopDeliveryStreamEncryptionHandler = new Hono().post(
  '/#X-Amz-Target=Firehose_20150804.StopDeliveryStreamEncryption',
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
      'x-amz-target': z.literal('Firehose_20150804.StopDeliveryStreamEncryption'),
    }),
  ),
  sValidator('json', StopDeliveryStreamEncryptionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
