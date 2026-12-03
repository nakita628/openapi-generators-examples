import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { EventReferenceSchema } from '../components'

export const createTimelineEventHandler = new Hono().post(
  '/createTimelineEvent',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      clientToken: Type.Optional(
        Type.String({
          minLength: 0,
          maxLength: 128,
          description:
            'A token that ensures that a client calls the action only once with the specified details.',
        }),
      ),
      eventData: Type.String({
        minLength: 0,
        maxLength: 12000,
        description: 'A short description of the event.',
      }),
      eventReferences: Type.Optional(
        Type.Array(EventReferenceSchema, {
          minItems: 0,
          maxItems: 10,
          description:
            "Adds one or more references to the <code>TimelineEvent</code>. A reference is an Amazon Web Services resource involved or associated with the incident. To specify a reference, enter its Amazon Resource Name (ARN). You can also specify a related item associated with a resource. For example, to specify an Amazon DynamoDB (DynamoDB) table as a resource, use the table's ARN. You can also specify an Amazon CloudWatch metric associated with the DynamoDB table as a related item.",
        }),
      ),
      eventTime: Type.String({
        format: 'date-time',
        description: 'The time that the event occurred.',
      }),
      eventType: Type.String({
        minLength: 0,
        maxLength: 100,
        description:
          'The type of event. You can create timeline events of type <code>Custom Event</code>.',
      }),
      incidentRecordArn: Type.String({
        pattern: '^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$',
        minLength: 0,
        maxLength: 1000,
        description:
          'The Amazon Resource Name (ARN) of the incident record that the action adds the incident to.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
