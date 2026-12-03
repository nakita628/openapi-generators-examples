import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EventReferenceSchema } from '../components'

export const createTimelineEventHandler = new Hono().post(
  '/createTimelineEvent',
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
      clientToken: z
        .string()
        .min(0)
        .max(128)
        .meta({
          description:
            'A token that ensures that a client calls the action only once with the specified details.',
        })
        .exactOptional(),
      eventData: z
        .string()
        .min(0)
        .max(12000)
        .meta({ description: 'A short description of the event.' }),
      eventReferences: z
        .array(EventReferenceSchema)
        .min(0)
        .max(10)
        .meta({
          description:
            "Adds one or more references to the <code>TimelineEvent</code>. A reference is an Amazon Web Services resource involved or associated with the incident. To specify a reference, enter its Amazon Resource Name (ARN). You can also specify a related item associated with a resource. For example, to specify an Amazon DynamoDB (DynamoDB) table as a resource, use the table's ARN. You can also specify an Amazon CloudWatch metric associated with the DynamoDB table as a related item.",
        })
        .exactOptional(),
      eventTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The time that the event occurred.' }),
      eventType: z
        .string()
        .min(0)
        .max(100)
        .meta({
          description:
            'The type of event. You can create timeline events of type <code>Custom Event</code>.',
        }),
      incidentRecordArn: z
        .string()
        .regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/)
        .min(0)
        .max(1000)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the incident record that the action adds the incident to.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
