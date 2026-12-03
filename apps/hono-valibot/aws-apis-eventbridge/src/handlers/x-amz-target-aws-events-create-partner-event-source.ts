import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreatePartnerEventSourceRequestSchema } from '../components'

export const xAmzTargetAwsEventsCreatePartnerEventSourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.CreatePartnerEventSource',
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
      'x-amz-target': v.literal('AWSEvents.CreatePartnerEventSource'),
    }),
  ),
  sValidator('json', CreatePartnerEventSourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
