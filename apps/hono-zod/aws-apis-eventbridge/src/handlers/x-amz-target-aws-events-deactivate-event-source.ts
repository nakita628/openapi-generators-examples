import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DeactivateEventSourceRequestSchema } from '../components'

export const xAmzTargetAwsEventsDeactivateEventSourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DeactivateEventSource',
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
      'x-amz-target': z.literal('AWSEvents.DeactivateEventSource'),
    }),
  ),
  sValidator('json', DeactivateEventSourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
