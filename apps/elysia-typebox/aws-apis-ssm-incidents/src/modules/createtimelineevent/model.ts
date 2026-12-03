import { t, type UnwrapSchema } from 'elysia'
import { EventReferenceSchema } from '../../components/schemas'

export const CreatetimelineeventModel = {
  CreateTimelineEventHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateTimelineEventBody: t.Object({
    clientToken: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 128,
        description:
          'A token that ensures that a client calls the action only once with the specified details.',
      }),
    ),
    eventData: t.String({
      minLength: 0,
      maxLength: 12000,
      description: 'A short description of the event.',
    }),
    eventReferences: t.Optional(
      t.Array(EventReferenceSchema, {
        minItems: 0,
        maxItems: 10,
        description:
          "Adds one or more references to the <code>TimelineEvent</code>. A reference is an Amazon Web Services resource involved or associated with the incident. To specify a reference, enter its Amazon Resource Name (ARN). You can also specify a related item associated with a resource. For example, to specify an Amazon DynamoDB (DynamoDB) table as a resource, use the table's ARN. You can also specify an Amazon CloudWatch metric associated with the DynamoDB table as a related item.",
      }),
    ),
    eventTime: t.Date({ description: 'The time that the event occurred.' }),
    eventType: t.String({
      minLength: 0,
      maxLength: 100,
      description:
        'The type of event. You can create timeline events of type <code>Custom Event</code>.',
    }),
    incidentRecordArn: t.String({
      pattern: '^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$',
      minLength: 0,
      maxLength: 1000,
      description:
        'The Amazon Resource Name (ARN) of the incident record that the action adds the incident to.',
    }),
  }),
} as const

export type CreatetimelineeventModel = {
  [k in keyof typeof CreatetimelineeventModel]: UnwrapSchema<(typeof CreatetimelineeventModel)[k]>
}
