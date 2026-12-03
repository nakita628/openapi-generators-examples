import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { RemoveTargetsRequestSchema } from '../components'

export const xAmzTargetAwsEventsRemoveTargetsHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.RemoveTargets',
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
      'x-amz-target': z.literal('AWSEvents.RemoveTargets'),
    }),
  ),
  sValidator('json', RemoveTargetsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
