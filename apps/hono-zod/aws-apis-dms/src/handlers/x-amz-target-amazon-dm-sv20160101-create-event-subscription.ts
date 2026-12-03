import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateEventSubscriptionMessageSchema } from '../components'

export const xAmzTargetAmazonDmSv20160101CreateEventSubscriptionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.CreateEventSubscription',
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
      'x-amz-target': z.literal('AmazonDMSv20160101.CreateEventSubscription'),
    }),
  ),
  sValidator('json', CreateEventSubscriptionMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
