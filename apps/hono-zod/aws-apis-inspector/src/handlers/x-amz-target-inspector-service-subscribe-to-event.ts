import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SubscribeToEventRequestSchema } from '../components'

export const xAmzTargetInspectorServiceSubscribeToEventHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.SubscribeToEvent',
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
      'x-amz-target': z.literal('InspectorService.SubscribeToEvent'),
    }),
  ),
  sValidator('json', SubscribeToEventRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
