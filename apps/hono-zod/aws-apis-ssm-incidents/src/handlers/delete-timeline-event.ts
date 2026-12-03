import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const deleteTimelineEventHandler = new Hono().post(
  '/deleteTimelineEvent',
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
    }),
  ),
  sValidator(
    'json',
    z.object({
      eventId: z
        .string()
        .min(0)
        .max(50)
        .meta({
          description:
            "The ID of the event to update. You can use <code>ListTimelineEvents</code> to find an event's ID.",
        }),
      incidentRecordArn: z
        .string()
        .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .min(0)
        .max(1000)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
