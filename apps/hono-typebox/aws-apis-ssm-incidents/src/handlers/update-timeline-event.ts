import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { EventReferenceSchema } from '../components'

export const updateTimelineEventHandler = new Hono().post(
  '/updateTimelineEvent',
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
            'A token that ensures that a client calls the operation only once with the specified details.',
        }),
      ),
      eventData: Type.Optional(
        Type.String({
          minLength: 0,
          maxLength: 12000,
          description: 'A short description of the event.',
        }),
      ),
      eventId: Type.String({
        minLength: 0,
        maxLength: 50,
        description:
          "The ID of the event to update. You can use <code>ListTimelineEvents</code> to find an event's ID.",
      }),
      eventReferences: Type.Optional(
        Type.Array(EventReferenceSchema, {
          minItems: 0,
          maxItems: 10,
          description:
            "<p>Updates all existing references in a <code>TimelineEvent</code>. A reference is an Amazon Web Services resource involved or associated with the incident. To specify a reference, enter its Amazon Resource Name (ARN). You can also specify a related item associated with that resource. For example, to specify an Amazon DynamoDB (DynamoDB) table as a resource, use its ARN. You can also specify an Amazon CloudWatch metric associated with the DynamoDB table as a related item.</p> <important> <p>This update action overrides all existing references. If you want to keep existing references, you must specify them in the call. If you don't, this action removes any existing references and enters only new references.</p> </important>",
        }),
      ),
      eventTime: Type.Optional(
        Type.String({ format: 'date-time', description: 'The time that the event occurred.' }),
      ),
      eventType: Type.Optional(
        Type.String({
          minLength: 0,
          maxLength: 100,
          description:
            'The type of event. You can update events of type <code>Custom Event</code>.',
        }),
      ),
      incidentRecordArn: Type.String({
        pattern: '^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$',
        minLength: 0,
        maxLength: 1000,
        description:
          'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
