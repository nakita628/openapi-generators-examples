import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StopEngagementRequestSchema } from '../components'

export const xAmzTargetSsmContactsStopEngagementHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.StopEngagement',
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
      'x-amz-target': z.literal('SSMContacts.StopEngagement'),
    }),
  ),
  sValidator('json', StopEngagementRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
